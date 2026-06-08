"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Stats } from "@/components/landing/Stats";
import { CTA } from "@/components/landing/CTA";
import { GradientBlobs } from "@/components/ui/AnimatedBackground";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <GradientBlobs />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Stats />
        <Features />
        <CTA />
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2026 CodeJudge. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <FiGithub size={18} />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <FiTwitter size={18} />
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">
              <FiLinkedin size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
