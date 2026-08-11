// ── Cloudflare R2 Object Storage Abstraction ─────────────────────────

export interface FileMetadata {
  key: string;
  size: number;
  contentType: string;
  uploadedAt: string;
  publicUrl: string;
}

export interface StorageService {
  uploadFile(key: string, data: ArrayBuffer | Uint8Array, contentType: string): Promise<FileMetadata>;
  getFileUrl(key: string): Promise<string>;
  deleteFile(key: string): Promise<boolean>;
}

export class CloudflareR2Storage implements StorageService {
  private r2Bucket?: any;
  private publicDomain: string;

  constructor(r2Bucket?: any, publicDomain = 'https://storage.nexora.edu') {
    this.r2Bucket = r2Bucket;
    this.publicDomain = publicDomain;
  }

  async uploadFile(key: string, data: ArrayBuffer | Uint8Array, contentType: string): Promise<FileMetadata> {
    const cleanKey = key.replace(/^\/+/, '');
    if (this.r2Bucket) {
      await this.r2Bucket.put(cleanKey, data, {
        httpMetadata: { contentType },
      });
    }

    return {
      key: cleanKey,
      size: data.byteLength,
      contentType,
      uploadedAt: new Date().toISOString(),
      publicUrl: `${this.publicDomain}/${cleanKey}`,
    };
  }

  async getFileUrl(key: string): Promise<string> {
    const cleanKey = key.replace(/^\/+/, '');
    return `${this.publicDomain}/${cleanKey}`;
  }

  async deleteFile(key: string): Promise<boolean> {
    const cleanKey = key.replace(/^\/+/, '');
    if (this.r2Bucket) {
      await this.r2Bucket.delete(cleanKey);
    }
    return true;
  }
}
