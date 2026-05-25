"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-28 bg-[#fff8ee] relative overflow-hidden scroll-mt-24"
    >
      {/* Background Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-100/40 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-orange-500 font-semibold uppercase tracking-wide">
              Get Involved
            </p>

            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Be Part of a Movement That Creates Real Impact
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Whether through donations, volunteering, or spreading awareness,
              every contribution helps us support communities and build
              meaningful change together.
            </p>

            {/* CTA Card */}
            <div className="mt-10 bg-white rounded-3xl shadow-xl p-8 border border-orange-100">
              <h3 className="text-2xl font-bold text-gray-900">
                Join Our Mission
              </h3>

              <p className="mt-4 text-gray-600">
                Support education, healthcare, and spiritual initiatives that
                positively impact thousands of lives.
              </p>

              <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-medium transition active:scale-95">
                Donate Now
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10"
          >
            <h3 className="text-3xl font-bold text-gray-900">Contact Us</h3>

            <p className="mt-3 text-gray-600">We'd love to hear from you.</p>

            <form className="mt-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none rounded-xl px-4 py-3 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none rounded-xl px-4 py-3 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none rounded-xl px-4 py-3 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-medium transition active:scale-95 "
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
