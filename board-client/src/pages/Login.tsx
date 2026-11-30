import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/api';
import type { AuthForm } from '../types/auth';

const Login = () => {
  const { login } = useAuth();                    // AuthProvider의 login() 꺼내기
  const navigate = useNavigate();                 // 코드로 화면 이동
  const location = useLocation();                 // 지금 주소 + 이전 화면이 넘겨준 state

  // 다른 화면이 넘겨준 값 — PrivateRoute: from(가려던 주소) · Signup: signup(가입 완료)
  // 주소창에 직접 입력해 들어오면 null
  const state = location.state as { from?: string; signup?: boolean } | null;
  const from = state?.from ?? '/posts';          // 로그인 후 갈 곳 (없으면 글 목록)

  const [form, setForm] = useState<AuthForm>({ username: '', password: '' });  // 입력값
  const [error, setError] = useState('');         // 오류 문구 (빈 문자열이면 숨김)

  // 입력할 때마다 — input의 name(username · password)으로 어느 칸인지 구분
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value })); // 나머지 칸은 그대로 두고 이 칸만 바꾼다
  };

  // 로그인 버튼(폼 제출)
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();                           // 폼 기본 동작(페이지 새로고침) 막기
    try {
      await login(form);                          // 서버 세션에 저장 (AuthProvider)
      navigate(from, { replace: true });          // 가려던 곳으로 — replace: 뒤로 가기에 로그인 화면이 남지 않음
    } catch (err) {
      setError(getErrorMessage(err));             // "아이디 또는 비밀번호가 일치하지 않습니다."
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: 420 }}>
      <h2 className="mb-4">로그인</h2>
      {/* 회원가입 화면에서 넘어왔을 때만 초록 알림 */}
      {state?.signup && <div className="alert alert-success">회원가입이 완료되었습니다. 로그인하세요.</div>}
      {/* 오류가 있을 때만 빨간 알림 */}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">아이디</label>
          {/* 제어 컴포넌트 — 화면 값(value)은 항상 form 상태에서 */}
          <input id="username" name="username" className="form-control"
                 value={form.username} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">비밀번호</label>
          <input id="password" name="password" type="password" className="form-control"
                 value={form.password} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">로그인</button>
      </form>
      <p className="text-center mt-3">아직 회원이 아니면 <Link to="/signup">회원가입</Link></p>
    </div>
  );
};

export default Login;