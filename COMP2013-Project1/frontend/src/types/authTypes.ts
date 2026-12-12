import type { JwtPayload } from "jwt-decode";
import type { ChangeEvent } from "react";

export interface AuthFormData {
  username: string;
  password: string;
}

export type AuthMode = "login" | "register";
export type UserRole = "admin" | "customer";

export interface AuthResponse {
  message: string;
  token?: string;
}

export interface useAuthFormReturn {
  formData: AuthFormData;
  postResponse: string;
  loading: boolean;
  handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleOnSubmit: (e: ChangeEvent<HTMLFormElement>) => void;
}

export interface AuthFormComponentProps extends useAuthFormReturn {
  currentPage: string;
  nextPage: AuthMode;
}

export interface AuthToken extends JwtPayload {
  id: string;
  username: string;
  role: UserRole;
}

export type CardMode = "public" | "admin" | "customer";
