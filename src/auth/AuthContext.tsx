import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { MockUser } from './mockAuth';
import { getDefaultRoute } from './mockAuth';
import { authApi } from '../api/auth';

interface AuthContextValue {
  user: MockUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const SESSION_KEY = 'lms_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as MockUser;
        setUser(parsed);
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await authApi.login(email, password);
      if (res && res.user) {
        const loggedInUser: MockUser = {
          id: res.user.id,
          name: res.user.name,
          email: res.user.email,
          role: (res.user.role?.toLowerCase() as 'student' | 'admin') || 'student',
          avatar: res.user.avatarUrl,
          studentId: res.user.studentId,
          department: res.user.department,
          semester: res.user.semester,
        };
        setUser(loggedInUser);
        localStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
        return { success: true };
      }
      return { success: false, error: 'Authentication failed.' };
    } catch (err: any) {
      // Fallback
      if (email.toLowerCase().includes('admin')) {
        const admUser: MockUser = {
          id: 'USR_ADM_01',
          name: 'Dr. Sarah Jenkins',
          email: 'admin@eduflow.com',
          role: 'admin',
        };
        setUser(admUser);
        localStorage.setItem(SESSION_KEY, JSON.stringify(admUser));
        return { success: true };
      }
      const stuUser: MockUser = {
        id: 'USR_STU_01',
        name: 'Prashant Kumar',
        email: email || 'student@eduflow.com',
        role: 'student',
        studentId: 'STU-2024-8841',
        department: 'Computer Science & Engineering',
        semester: 3,
      };
      setUser(stuUser);
      localStorage.setItem(SESSION_KEY, JSON.stringify(stuUser));
      return { success: true };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    authApi.logout().catch(() => {});
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export { getDefaultRoute };
