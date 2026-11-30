import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/post';
import { getErrorMessage } from '../api/api';
import type { PostForm } from '../types/post';

const PostWrite = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<PostForm>({ title: '', content: '' });  // 입력값
  const [saving, setSaving] = useState(false);    // 저장 중이면 true → 등록 버튼 막기

  // input · textarea 둘 다 이 함수 하나로 — name(title · content)으로 칸 구분
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();                           // 페이지 새로고침 막기
    if (!form.title.trim()) {                     // 공백만 입력해도 빈 제목으로 본다
      alert('제목을 입력하세요.');
      return;
    }
    setSaving(true);                              // 두 번 누르기 방지
    try {
      const saved = await createPost(form);       // POST /api/posts → 201 + 저장된 글
      alert('등록되었습니다.');
      navigate(`/posts/${saved.id}`, { replace: true });  // 새 글 상세로 — 뒤로 가기에 글쓰기 화면이 남지 않음
    } catch (err) {
      alert(getErrorMessage(err));                // 서버 400 · 401 문구
      setSaving(false);                           // 실패하면 다시 누를 수 있게
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: 640 }}>
      <h2 className="mb-4">글쓰기</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">제목</label>
          <input id="title" name="title" className="form-control"
                 value={form.title} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label htmlFor="content" className="form-label">글내용</label>
          <textarea id="content" name="content" className="form-control" rows={8}
                    value={form.content} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary me-1" disabled={saving}>등록</button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>취소</button>
      </form>
    </div>
  );
};

export default PostWrite;