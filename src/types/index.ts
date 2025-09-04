export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateUserRequest {
  email: string;
  name?: string;
}

export interface UpdateUserRequest {
  name?: string;
}

export interface CreatePostRequest {
  title: string;
  content?: string;
  published?: boolean;
  authorId: string;
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  published?: boolean;
}
