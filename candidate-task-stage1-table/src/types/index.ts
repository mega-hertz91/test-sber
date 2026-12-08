export type User = {
  id: number;
  fullName: string;
  department: string;
  hireDate: string;
  status: string;
}

export type Response<T> = {
  success: boolean,
  data: T,
  error?: string,
}
