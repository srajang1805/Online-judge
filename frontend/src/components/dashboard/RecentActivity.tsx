"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { FiActivity, FiCode, FiCheckCircle, FiAward, FiTrendingUp } from "react-icons/fi";
import { formatRelativeTime } from "@/lib/utils";
import type { Activity } from "@/types";

const activities: Activity[] = [
  {
    id: "1",
    type: "problem_solved",
    description: "Solved 'Two Sum' in Python",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    type: "submission",
    description: "Submitted 'Reverse Linked List' in TypeScript",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    type: "achievement",
    description: "Earned '7-Day Streak' achievement",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    type: "rank_up",
    description: "Climbed to #42 on the leaderboard",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    type: "problem_solved",
    description: "Solved 'Binary Search' in Go",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const activityConfig = {
  submission: { icon: FiCode, color: "text-blue-500", bg: "bg-blue-500/10" },
  problem_solved: { icon: FiCheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
  achievement: { icon: FiAward, color: "text-purple-500", bg: "bg-purple-500/10" },
  rank_up: { icon: FiTrendingUp, color: "text-yellow-500", bg: "bg-yellow-500/10" },
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <FiActivity className="text-gray-500" size={18} />
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {activities.map((activity, index) => {
            const config = activityConfig[activity.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-surface-200 transition-colors"
              >
                <div
                  className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}
                >
                  <Icon className={config.color} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
