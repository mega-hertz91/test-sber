export type UserStatus = "Работает" | "В отпуске" | "Уволен" | "На испытательном сроке"

export type User = {
  id: number;
  fullName: string;
  department: string;
  hireDate: string;
  status: UserStatus;
}

export type Response<T> = {
  success: boolean;
  data: T;
  error?: string;
}

export type SortOrder = {
  field: keyof User;
  direction: "asc" | "desc" | '';
}
