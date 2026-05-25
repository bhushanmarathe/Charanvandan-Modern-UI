"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-[#fff8ee] to-yellow-50 -z-10" />

      {/* Decorative Blur */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-200/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">
              Empowering Communities Through Faith
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900 tracking-tight">
              Creating Spiritual Impact Through
              <span className="text-orange-500"> Compassion & Giving</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              Join a movement dedicated to supporting communities, uplifting
              lives, and building a future rooted in service, devotion, and
              meaningful social impact.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full font-medium transition active:scale-95">
                Explore Campaigns
              </button>

              <button className="border border-orange-300 hover:border-orange-500 hover:text-orange-500 text-gray-700 px-7 py-3 rounded-full font-medium transition active:scale-95">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">10K+</h3>
                <p className="text-gray-600 mt-1 text-sm">Lives Impacted</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">150+</h3>
                <p className="text-gray-600 mt-1 text-sm">Active Campaigns</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-gray-900">50+</h3>
                <p className="text-gray-600 mt-1 text-sm">Communities Served</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop"
                alt="Community support"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl p-5 w-64">
              <p className="text-sm text-gray-500">Monthly Donations</p>

              <h3 className="text-3xl font-bold text-orange-500 mt-2">₹12L+</h3>

              <p className="text-sm text-gray-600 mt-2">
                Raised to support education, healthcare, and spiritual
                initiatives.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
