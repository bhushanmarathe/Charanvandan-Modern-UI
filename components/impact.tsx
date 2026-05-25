"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Users, Landmark, HandCoins } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "10K+",
    label: "Lives Impacted",
  },
  {
    icon: HeartHandshake,
    number: "150+",
    label: "Campaigns Completed",
  },
  {
    icon: Landmark,
    number: "50+",
    label: "Communities Supported",
  },
  {
    icon: HandCoins,
    number: "₹2Cr+",
    label: "Donations Raised",
  },
];

export default function Impact() {
  return (
    <section
      id="impact"
      className="py-20 sm:py-24 lg:py-28 bg-gradient-to-br from-orange-500 to-orange-600 text-white relative overflow-hidden scroll-mt-24"
    >
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="uppercase tracking-widest text-orange-100 font-semibold">
            Our Impact
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
            Together We’re Creating Meaningful Change
          </h2>

          <p className="mt-6 text-lg text-orange-50 leading-relaxed">
            Through collective generosity and community-driven efforts, we
            continue to support lives, strengthen communities, and create
            sustainable social impact.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center hover:bg-white/15 transition"
              >
                <div className="flex justify-center">
                  <div className="bg-white/20 p-4 rounded-2xl">
                    <Icon size={32} />
                  </div>
                </div>

                <h3 className="mt-6 text-4xl font-bold">{stat.number}</h3>

                <p className="mt-3 text-orange-50">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
