"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  FiGrid,
  FiCode,
  FiBarChart2,
  FiAward,
  FiSettings,
  FiActivity,
  FiHelpCircle,
} from "react-icons/fi";

const sidebarItems = [
  { icon: FiGrid, label: "Overview", href: "/dashboard" },
  { icon: FiCode, label: "Problems", href: "/dashboard/problems" },
  { icon: FiBarChart2, label: "Submissions", href: "/dashboard/submissions" },
  { icon: FiAward, label: "Leaderboard", href: "/dashboard/leaderboard" },
  { icon: FiActivity, label: "Activity", href: "/dashboard/activity" },
  { icon: FiSettings, label: "Settings", href: "/dashboard/settings" },
  { icon: FiHelpCircle, label: "Help", href: "/dashboard/help" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-16 bottom-0 border-r border-white/[0.06] bg-surface/50 backdrop-blur-xl">
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                  isActive
                    ? "bg-brand-600/20 text-brand-400 border border-brand-500/20"
                    : "text-gray-400 hover:text-white hover:bg-surface-200"
                )}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/[0.06]">
        <div className="glass rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Free Plan</p>
          <div className="w-full h-1.5 bg-surface-300 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-brand-500 rounded-full" />
          </div>
          <p className="text-xs text-gray-600 mt-1">3/10 problems solved</p>
        </div>
      </div>
    </aside>
  );
}
