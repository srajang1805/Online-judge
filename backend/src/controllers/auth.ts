import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import * as authService from "../services/auth";
import { AuthRequest } from "../types";

const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

function setRefreshCookie(res: Response, refreshToken: string) {
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    maxAge: REFRESH_TOKEN_MAX_AGE,
    path: "/api/auth",
  });
}

function setAccessCookie(res: Response, accessToken: string) {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: "/",
  });
}

function clearAuthCookies(res: Response) {
  res.clearCookie("refreshToken", { path: "/api/auth" });
  res.clearCookie("accessToken", { path: "/" });
}

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.registerUser(req.body);

  setAccessCookie(res, result.tokens.accessToken);
  setRefreshCookie(res, result.tokens.refreshToken);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: { user: result.user },
  });
}) as any;

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.loginUser(req.body);

  setAccessCookie(res, result.tokens.accessToken);
  setRefreshCookie(res, result.tokens.refreshToken);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: { user: result.user },
  });
}) as any;

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  clearAuthCookies(res);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
}) as any;

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const token =
    req.cookies?.refreshToken ||
    req.body?.refreshToken;

  if (!token) {
    res.status(401).json({
      success: false,
      message: "Refresh token required",
    });
    return;
  }

  const result = await authService.refreshUserTokens(token);

  setAccessCookie(res, result.tokens.accessToken);
  setRefreshCookie(res, result.tokens.refreshToken);

  res.status(200).json({
    success: true,
    message: "Tokens refreshed",
    data: { user: result.user },
  });
}) as any;

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await authService.getCurrentUser(req.user!.userId);

  res.status(200).json({
    success: true,
    message: "User retrieved",
    data: { user },
  });
}) as any;
