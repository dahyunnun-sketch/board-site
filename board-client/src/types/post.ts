// 서버 PostResponse와 같은 모양
export interface Post {
  id: number;
  title: string;
  content: string;
  writer: string;
  createdAt: string;   // LocalDateTime → "2026-11-20T10:15:30.123" 문자열
  updatedAt: string;
}

// 글쓰기 · 수정 폼 — writer는 서버가 로그인 아이디로 넣는다
export interface PostForm {
  title: string;
  content: string;
}

// 검색 유형 — 이 세 값만 허용
export type SearchType = 'title' | 'content' | 'writer';