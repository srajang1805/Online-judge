"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import {
  FiCode,
  FiCheckCircle,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import type { DashboardStats } from "@/types";

const iconMap = {
  totalProblems: FiCode,
  solvedProblems: FiCheckCircle,
  successRate: FiTrendingUp,
  currentStreak: FiZap,
};

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    {
      label: "Total Problems",
      value: stats.totalProblems,
      icon: FiCode,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Solved",
      value: stats.solvedProblems,
      icon: FiCheckCircle,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      label: "Success Rate",
      value: `${stats.successRate}%`,
      icon: FiTrendingUp,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Current Streak",
      value: `${stats.currentStreak} days`,
      icon: FiZap,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{card.label}</p>
                    <p className="text-2xl font-bold text-white">{card.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                    <Icon className={card.color} size={20} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
