"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiCode } from "react-icons/fi";

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  alternativeLabel: string;
  alternativeLink: string;
  alternativeText: string;
}

export function AuthCard({
  children,
  title,
  subtitle,
  alternativeLabel,
  alternativeLink,
  alternativeText,
}: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center">
                <FiCode className="text-white" size={22} />
              </div>
              <span className="font-bold text-xl text-white">CodeJudge</span>
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl font-bold text-white mb-2"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-gray-400"
            >
              {subtitle}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {children}
          </motion.div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              {alternativeLabel}{" "}
              <Link
                href={alternativeLink}
                className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
              >
                {alternativeText}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
