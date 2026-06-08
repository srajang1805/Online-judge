import { Request } from "express";

export interface JwtPayload {
  userId: string;
  role: "USER" | "ADMIN";
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface AuthResponse {
  user: {
    id: string;
    username: string;
    email: string;
    role: "USER" | "ADMIN";
  };
}
