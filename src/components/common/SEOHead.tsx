import React from 'react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

interface Props {
  title: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  schemaJson?: object;
}

export const SEOHead: React.FC<Props> = (props) => {
  useDocumentMeta(props);
  return null;
};
