import type { SearchType, Post, PostForm } from "../types/post";
import api from "./api";

// 글 목록. 검색 - GET /api/posts?type=title&keyword=공지
export async function getPosts(type?: SearchType, keyword?: string): Promise<Post[]> {
    const response = await api.get<Post[]>('/posts', {params: {type, keyword}});
    return response.data;
}


// 글 상세보기 - GET /api/posts/1
export async function getPost(id:number): Promise<Post> {
    const response = await api.get<Post>(`/posts/${id}`)
    return response.data;
}

// 등록 — POST /api/posts (로그인 필요 — CSRF 헤더는 axios가 자동)
export async function createPost(form: PostForm): Promise<Post> {
  const response = await api.post<Post>('/posts', form);
  return response.data;
}

// 수정 — PUT /api/posts/{id} (본인)
export async function updatePost(id: number, form: PostForm): Promise<Post> {
  const response = await api.put<Post>(`/posts/${id}`, form);
  return response.data;
}

// 삭제 — DELETE /api/posts/{id} (본인)
export async function deletePost(id: number): Promise<void> {
  await api.delete(`/posts/${id}`);
}