export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  avatar?: string;
  createdAt: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  createdAt: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export interface TableState<T> {
  data: T[];
  loading: boolean;
  page: number;
  pageSize: number;
  total: number;
  search: string;
  sortBy: keyof T;
  sortOrder: "asc" | "desc";
}
