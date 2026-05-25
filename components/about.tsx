"use client";

import { motion } from "framer-motion";
import { Heart, Globe, HandHelping } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Compassion First",
    description:
      "Supporting individuals and communities through meaningful initiatives rooted in care and humanity.",
  },
  {
    icon: Globe,
    title: "Community Impact",
    description:
      "Building sustainable programs that create long-term positive social and spiritual change.",
  },
  {
    icon: HandHelping,
    title: "Collective Giving",
    description:
      "Encouraging people to come together and contribute toward causes that truly matter.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 bg-white scroll-mt-24"
    >
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop"
                alt="Helping community"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute top-6 right-6 bg-white shadow-lg rounded-2xl px-5 py-4">
              <p className="text-sm text-gray-500">Community Support</p>

              <h3 className="text-2xl font-bold text-orange-500">25+ Cities</h3>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-500 font-semibold uppercase tracking-wide mb-4">
              Our Mission
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Bridging Spiritual Values With Real-World Impact
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Our platform empowers communities through collective giving,
              impactful initiatives, and meaningful engagement. We aim to
              combine spirituality, compassion, and technology to create lasting
              social transformation.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-orange-100 hover:shadow-lg transition bg-[#fffaf5]"
                  >
                    <div className="bg-orange-100 text-orange-500 p-3 rounded-xl">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </h3>

                      <p className="text-gray-600 mt-2 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
