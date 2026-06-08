export interface User {
  id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface DashboardStats {
  totalProblems: number;
  solvedProblems: number;
  totalSubmissions: number;
  successRate: number;
  currentStreak: number;
  rank: number;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  solved: number;
  avatar?: string;
}

export interface Activity {
  id: string;
  type: "submission" | "problem_solved" | "achievement" | "rank_up";
  description: string;
  timestamp: string;
}
