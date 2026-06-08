import jwt, { type SignOptions } from "jsonwebtoken";
import { JwtPayload, TokenPair } from "../types";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export function signAccessToken(payload: JwtPayload): string {
  return jwt.sign(
    payload,
    ACCESS_SECRET,
    { expiresIn: "15m" } as SignOptions
  );
}

export function signRefreshToken(payload: JwtPayload): string {
  return jwt.sign(
    payload,
    REFRESH_SECRET,
    { expiresIn: "7d" } as SignOptions
  );
}

export function generateTokenPair(payload: JwtPayload): TokenPair {
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, ACCESS_SECRET) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, REFRESH_SECRET) as JwtPayload;
}
