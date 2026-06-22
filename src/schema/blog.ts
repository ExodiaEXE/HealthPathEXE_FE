export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  summary?: string;
  thumbnailUrl?: string;
  categoryId: string;
  categoryName: string;
  views: number;
  isActive: boolean;
  createdAt: string;
}

export interface BlogDetail {
  id: string;
  title: string;
  slug: string;
  body: string;
  summary?: string;
  thumbnailUrl?: string;
  categoryId: string;
  categoryName: string;
  views: number;
  isActive: boolean;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PageResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
