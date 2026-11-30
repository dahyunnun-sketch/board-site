import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// 로그인한 사람만 들어갈 수 있는 화면을 감싼다
const PrivateRoute = () => {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="text-muted">로그인 확인 중…</p>;   // me() 응답 기다리기

  if (!isLoggedIn) {
    // 로그인 후 원래 가려던 화면으로 돌아오도록 주소를 넘긴다
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;   // 감싼 자식 Route 화면을 그린다
};

export default PrivateRoute;