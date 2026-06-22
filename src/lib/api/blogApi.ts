import { BlogCategory, Blog, BlogDetail, PageResponse } from "@/schema/blog";
import axiosInstance from "../axiosInstance";

const blogApi = {
  // ─── Categories ─────────────────────────────────────────────────────────────
  getCategories: async (): Promise<BlogCategory[]> => {
    const response = await axiosInstance.get<BlogCategory[]>("/blog-categories");
    return response.data;
  },

  // ─── Blogs ──────────────────────────────────────────────────────────────────
  getBlogs: async (
    categoryId?: string,
    search?: string,
    page: number = 1,
    pageSize: number = 100
  ): Promise<PageResponse<Blog>> => {
    const params: Record<string, string | number> = { page, pageSize };
    if (categoryId) params.categoryId = categoryId;
    if (search) params.search = search;

    const response = await axiosInstance.get<PageResponse<Blog>>("/blogs", { params });
    return response.data;
  },

  getBlogBySlug: async (slug: string): Promise<BlogDetail> => {
    const response = await axiosInstance.get<BlogDetail>(`/blogs/${slug}`);
    return response.data;
  },
};

export default blogApi;
