import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
    const { username, isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();                 // 서버 세션 삭제를 기다린 뒤
        navigate('/');
    };

    return(
        <header>
            {/* 로그인 상태 (오른쪽 위) */}
            <div className="container d-flex justify-content-end align-items-center gap-2 py-2">
                {isLoggedIn ? (
                    <>
                        <span>{username}님</span>
                        <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>로그아웃</button>
                    </>
                    ) : (
                    <>
                        <Link to="/login" className="btn btn-outline-primary btn-sm">로그인</Link>
                        <Link to="/signup" className="btn btn-outline-secondary btn-sm">회원가입</Link>
                    </>
                )}
            </div>

            <div className="p-5 mb-4 text-center bg-light">
                <h1 className="mb-0">
                    <Link to='/' className="text-reset text-decoration-none">My Board</Link>
                </h1>
            </div>
        </header>
    )
}

export default Header;