"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/Card";
import {
  FiZap,
  FiShield,
  FiGlobe,
  FiBarChart2,
  FiCpu,
  FiUsers,
} from "react-icons/fi";

const features = [
  {
    icon: FiZap,
    title: "Lightning Fast",
    description:
      "Execute code in milliseconds with our optimized sandbox environment supporting 12+ programming languages.",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    icon: FiCpu,
    title: "AI-Powered Assistance",
    description:
      "Get intelligent code reviews, personalized hints, and step-by-step guidance from our advanced AI engine.",
    color: "text-brand-500",
    bg: "bg-brand-500/10",
  },
  {
    icon: FiShield,
    title: "Secure Execution",
    description:
      "Enterprise-grade sandbox isolation ensures your code runs safely without compromising platform security.",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: FiGlobe,
    title: "Multi-Language",
    description:
      "Write solutions in Python, JavaScript, TypeScript, Go, Rust, C++, Java, and many more languages.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: FiBarChart2,
    title: "Analytics & Insights",
    description:
      "Track your progress with detailed analytics, identify weak spots, and measure your growth over time.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: FiUsers,
    title: "Global Community",
    description:
      "Compete with developers worldwide, participate in contests, and climb the global leaderboard.",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything you need to{" "}
            <span className="text-gradient">succeed</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A complete platform designed to accelerate your coding journey from
            beginner to expert.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent>
                    <div
                      className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
                    >
                      <Icon className={feature.color} size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
