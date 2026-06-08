import bcrypt from "bcryptjs";
import prisma from "../utils/prisma";
import { generateTokenPair } from "../utils/jwt";
import { RegisterInput, LoginInput } from "../validators/auth";
import { ConflictError, UnauthorizedError } from "../utils/errors";

const SALT_ROUNDS = 12;

export async function registerUser(input: RegisterInput) {
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: input.email }, { username: input.username }],
    },
  });

  if (existingUser) {
    if (existingUser.email === input.email) {
      throw new ConflictError("Email already registered");
    }
    throw new ConflictError("Username already taken");
  }

  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      username: input.username,
      email: input.email,
      passwordHash,
    },
  });

  const tokenPayload = { userId: user.id, role: user.role };
  const tokens = generateTokenPair(tokenPayload);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    tokens,
  };
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isValidPassword = await bcrypt.compare(
    input.password,
    user.passwordHash
  );

  if (!isValidPassword) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const tokenPayload = { userId: user.id, role: user.role };
  const tokens = generateTokenPair(tokenPayload);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    tokens,
  };
}

export async function refreshUserTokens(refreshToken: string) {
  const { verifyRefreshToken } = await import("../utils/jwt");

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch {
    throw new UnauthorizedError("Invalid or expired refresh token");
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.userId },
  });

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  const tokenPayload = { userId: user.id, role: user.role };
  const tokens = generateTokenPair(tokenPayload);

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    tokens,
  };
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}
