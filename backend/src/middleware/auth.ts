import { Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { AuthRequest } from "../types";
import { UnauthorizedError } from "../utils/errors";
import { Role } from "@prisma/client";

export function authenticate(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  const token =
    req.cookies?.accessToken ||
    req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    throw new UnauthorizedError("Access token required");
  }

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch {
    throw new UnauthorizedError("Invalid or expired access token");
  }
}

export function authorize(...roles: Role[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new UnauthorizedError("Authentication required");
    }

    if (!roles.includes(req.user.role as Role)) {
      throw new UnauthorizedError("Insufficient permissions");
    }

    next();
  };
}
