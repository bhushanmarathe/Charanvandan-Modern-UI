"use client";

import { motion } from "framer-motion";

const campaigns = [
  {
    title: "Food Donation Drive",
    description:
      "Providing meals and essentials to underprivileged families across communities.",
    raised: "₹4.2L",
    goal: "₹6L",
    progress: 70,
    image:
      "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Education Support",
    description:
      "Helping children gain access to learning resources, mentorship, and opportunities.",
    raised: "₹8.5L",
    goal: "₹10L",
    progress: 85,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Healthcare Initiative",
    description:
      "Supporting medical camps, healthcare awareness, and essential treatment access.",
    raised: "₹5.1L",
    goal: "₹7L",
    progress: 72,
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Campaigns() {
  return (
    <section
      id="campaigns"
      className="py-20 sm:py-24 lg:py-28 bg-[#fff8ee] scroll-mt-24"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-orange-500 font-semibold uppercase tracking-wide">
            Our Campaigns
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900">
            Supporting Causes That Create Lasting Change
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Every contribution helps strengthen communities through education,
            healthcare, food support, and spiritual initiatives.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-60 object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {campaign.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {campaign.description}
                </p>

                {/* Progress */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Raised: {campaign.raised}</span>
                    <span>Goal: {campaign.goal}</span>
                  </div>

                  <div className="w-full h-3 bg-orange-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange-500 rounded-full"
                      style={{ width: `${campaign.progress}%` }}
                    />
                  </div>
                </div>

                {/* Button */}
                <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition active:scale-95">
                  Support Campaign
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
