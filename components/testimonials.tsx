"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Volunteer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "Being part of this initiative has been incredibly fulfilling. It’s inspiring to see how technology and compassion can come together to create real impact.",
  },
  {
    name: "Rahul Verma",
    role: "Donor",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "The platform feels transparent, trustworthy, and easy to use. I love being able to directly support campaigns that truly matter.",
  },
  {
    name: "Priya Nair",
    role: "Community Member",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "Through the support provided here, our local community received educational resources and healthcare assistance that genuinely changed lives.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 lg:py-28 bg-white scroll-mt-24"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-orange-500 font-semibold uppercase tracking-wide">
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900">
            Stories From People We’ve Impacted
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Hear from volunteers, donors, and community members who have
            experienced the positive impact firsthand.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="bg-[#fffaf5] border border-orange-100 rounded-3xl p-8 hover:shadow-xl transition"
            >
              {/* Quote */}
              <p className="text-gray-600 leading-relaxed text-lg">
                “{testimonial.quote}”
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-orange-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
