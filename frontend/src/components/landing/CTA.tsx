"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { FiArrowRight } from "react-icons/fi";

export function CTA() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-purple-500/10 to-pink-500/10" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to level up your{" "}
              <span className="text-gradient">coding skills</span>?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
              Join thousands of developers who are already using CodeJudge to
              master programming with AI-powered guidance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" rightIcon={<FiArrowRight />}>
                  Get Started Free
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="secondary" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
            <p className="text-xs text-gray-600 mt-4">
              No credit card required - Start coding in seconds
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
