import { createContext, useContext } from 'react';
import type { AuthForm } from '../types/auth';

export interface AuthContextType {
  username: string | null;                    // 로그인 아이디 (로그인 전 null)
  role: string | null;                        // 'USER' | 'ADMIN'
  isLoggedIn: boolean;
  isAdmin: boolean;
  loading: boolean;                           // 서버에 로그인 상태를 묻는 중
  login: (form: AuthForm) => Promise<void>;
  logout: () => Promise<void>;                // 서버에 요청하므로 async
}

export const AuthContext = createContext<AuthContextType | null>(null);

// 화면에서 로그인 상태를 꺼내 쓰는 Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth는 AuthProvider 안에서만 사용할 수 있습니다.');
  }
  return context;
}