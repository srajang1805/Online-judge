"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { FiAward, FiStar } from "react-icons/fi";
import type { LeaderboardEntry } from "@/types";

const topUsers: LeaderboardEntry[] = [
  { rank: 1, username: "alex_coder", score: 2840, solved: 156 },
  { rank: 2, username: "sarah_dev", score: 2720, solved: 148 },
  { rank: 3, username: "mike_byte", score: 2650, solved: 142 },
  { rank: 4, username: "emma_js", score: 2510, solved: 135 },
  { rank: 5, username: "ray_rust", score: 2430, solved: 128 },
];

const rankColors = ["text-yellow-500", "text-gray-300", "text-orange-500"];

export function LeaderboardPreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performers</CardTitle>
        <FiAward className="text-gray-500" size={18} />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {topUsers.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface-200 transition-colors"
            >
              <div className="w-8 text-center">
                {entry.rank <= 3 ? (
                  <FiStar
                    className={`${rankColors[entry.rank - 1]} mx-auto`}
                    size={18}
                  />
                ) : (
                  <span className="text-sm text-gray-500">{entry.rank}</span>
                )}
              </div>
              <div className="flex-1">
                <span className="text-sm text-white font-medium">
                  {entry.username}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-400">{entry.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
