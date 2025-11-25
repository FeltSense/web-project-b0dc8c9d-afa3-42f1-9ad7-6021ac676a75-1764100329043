'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "AntiVenom saved my life when I was bitten by a rattlesnake on a hiking trip. Their rapid response team arrived within minutes with the exact antivenom I needed. Forever grateful.",
      name: "Sarah Mitchell",
      role: "Outdoor Enthusiast",
      avatar: "https://i.pravatar.cc/150?img=45",
      rating: 5
    },
    {
      quote: "As an ER physician, I trust AntiVenom for all our critical cases. Their quality control and delivery speed are unmatched in the industry.",
      name: "Dr. James Chen",
      role: "Emergency Medicine",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5
    },
    {
      quote: "Working in remote wildlife research, having access to AntiVenom's mobile service gives our team peace of mind. Their expertise in exotic venoms is exceptional.",
      name: "Maria Rodriguez",
      role: "Wildlife Researcher",
      avatar: "https://i.pravatar.cc/150?img=32",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Real stories from people whose lives were saved by AntiVenom
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-slate-500 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
