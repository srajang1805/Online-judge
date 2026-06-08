"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { FiCode } from "react-icons/fi";

const languages = [
  { name: "Python", solved: 45, total: 100, color: "bg-yellow-500" },
  { name: "JavaScript", solved: 30, total: 80, color: "bg-green-500" },
  { name: "TypeScript", solved: 25, total: 60, color: "bg-blue-500" },
  { name: "Go", solved: 15, total: 40, color: "bg-cyan-500" },
  { name: "Rust", solved: 8, total: 30, color: "bg-orange-500" },
];

export function ProgressWidget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Language Progress</CardTitle>
        <FiCode className="text-gray-500" size={18} />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {languages.map((lang, index) => {
            const percentage = Math.round((lang.solved / lang.total) * 100);
            return (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-gray-400">{lang.name}</span>
                  <span className="text-sm text-gray-500">
                    {lang.solved}/{lang.total}
                  </span>
                </div>
                <div className="w-full h-2 bg-surface-300 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${lang.color}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
