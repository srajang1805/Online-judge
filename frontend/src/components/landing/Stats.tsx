"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "500+", label: "Coding Problems" },
  { value: "12", label: "Languages" },
  { value: "10K+", label: "Active Users" },
  { value: "50K+", label: "Submissions" },
  { value: "99.9%", label: "Uptime" },
];

function Counter({ value }: { value: string }) {
  return (
    <span className="text-3xl sm:text-4xl font-bold text-gradient">
      {value}
    </span>
  );
}

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Counter value={stat.value} />
                <div className="text-sm text-gray-500 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
