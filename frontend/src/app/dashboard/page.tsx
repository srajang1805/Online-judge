"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { ProgressWidget } from "@/components/dashboard/ProgressWidget";
import { LeaderboardPreview } from "@/components/dashboard/LeaderboardPreview";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { useProtectedRoute } from "@/hooks/useProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";
import { PageLoader } from "@/components/ui/LoadingSpinner";
import type { DashboardStats } from "@/types";
import { FiBell } from "react-icons/fi";

const stats: DashboardStats = {
  totalProblems: 500,
  solvedProblems: 47,
  totalSubmissions: 189,
  successRate: 68,
  currentStreak: 7,
  rank: 423,
};

export default function DashboardPage() {
  const { isLoading } = useProtectedRoute();
  const { user } = useAuth();

  if (isLoading) return <PageLoader />;

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <Sidebar />

      <main className="lg:pl-64 pt-16">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-2xl font-bold text-white">
                Welcome back, {user?.username}
              </h1>
              <p className="text-gray-500 mt-1">
                Here&apos;s your coding progress overview
              </p>
            </div>
            <button className="relative p-2 rounded-lg hover:bg-surface-200 transition-colors">
              <FiBell className="text-gray-400" size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </motion.div>

          <div className="space-y-6">
            <StatsCards stats={stats} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ProgressWidget />
              </div>
              <div>
                <LeaderboardPreview />
              </div>
            </div>

            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  );
}
