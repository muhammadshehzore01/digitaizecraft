import { apiFetch } from './client';


export const FALLBACK_BLOGS = [];


export async function getBlogs() {

  const data = await apiFetch('/blogs');

  return Array.isArray(data)
    ? data
    : FALLBACK_BLOGS;
}


export async function getBlogBySlug(slug) {

  const data = await apiFetch(`/blogs/${slug}`);

  if (data && data.slug) {
    return data;
  }


  return FALLBACK_BLOGS.find(
    blog => blog.slug === slug
  ) || null;
}
