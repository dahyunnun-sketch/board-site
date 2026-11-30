import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { login as loginApi, logout as logoutApi, me } from '../api/auth';
import type { AuthForm, UserInfo } from '../types/auth';

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserInfo | null>(null);   // 로그인 사용자 (로그인 전 null)
  const [loading, setLoading] = useState(true);              // me() 응답을 기다리는 중

  // ① 처음 열릴 때(새로고침 포함) — 서버에 “나 로그인했나?” 묻기 (+ CSRF 쿠키 받기)
  useEffect(() => {
    me()
      .then(setUser)                       // 200 → 내 정보 · 204 → null(로그인 안 함)
      .catch(() => setUser(null))          // 서버 꺼짐(502) · 500 등 → 비로그인으로 처리
      .finally(() => setLoading(false));   // 성공 · 실패 모두 — 확인 끝
  }, []);

  // ② 로그인 — 서버가 세션에 저장 → 응답으로 받은 내 정보로 상태 채우기
  //    실패(아이디 · 비밀번호 틀림)하면 loginApi가 throw → Login.tsx의 catch가 오류 문구 표시
  const login = async (form: AuthForm) => {
    const userInfo = await loginApi(form); // POST /api/auth/login → 응답에 내 정보(UserInfo)
    setUser(userInfo);                     // 받은 정보로 바로 상태 채우기 — me()를 또 부를 필요 없음
  };

  // ③ 로그아웃 — 서버 세션 삭제 → 새 CSRF 쿠키 받기
  const logout = async () => {
    await logoutApi();                     // POST /api/auth/logout
    setUser(null);                         // 화면 상태도 비로그인으로
    await me();                            // 로그아웃 때 지워진 XSRF-TOKEN 쿠키를 다시 받는다
  };

  return (
    <AuthContext.Provider value={{
      username: user?.username ?? null,
      role: user?.role ?? null,
      isLoggedIn: user !== null,                // user가 있으면 로그인 상태
      isAdmin: user?.role === 'ADMIN',          // 관리자 메뉴 표시용 (C 탭)
      loading, login, logout,
    }}>
      {children}                                {/* App 전체 — 어느 화면에서든 useAuth()로 꺼내 쓴다 */}
    </AuthContext.Provider>
  );
};

export default AuthProvider;