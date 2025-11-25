'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, CheckCircle, Award } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative bg-white pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-teal-50 text-teal-600 px-4 py-2 rounded-full mb-8"
            >
              <Award className="w-4 h-4" />
              <span className="text-sm font-semibold">Trusted by 50,000+ Patients</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-6"
            >
              Fast, Life-Saving
              <span className="text-teal-600"> Antivenom</span> Treatment
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-500 mb-8 max-w-2xl leading-relaxed"
            >
              Access emergency antivenom treatment within minutes. Our nationwide network ensures you get the care you need when every second counts.
            </motion.p>

            {/* Trust Elements */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col gap-3 mb-10"
            >
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 rounded-full p-1">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                </div>
                <span className="text-slate-600 font-medium">24/7 Emergency Response Team</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 rounded-full p-1">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                </div>
                <span className="text-slate-600 font-medium">FDA-Approved Antivenom Solutions</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 rounded-full p-1">
                  <CheckCircle className="w-5 h-5 text-teal-600" />
                </div>
                <span className="text-slate-600 font-medium">Insurance Coverage Assistance</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md group"
              >
                Get Emergency Help
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300"
              >
                Learn More
              </a>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-6 mt-12 pt-8 border-t border-slate-100"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-600 font-medium">FDA Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-600 font-medium">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                <span className="text-sm text-slate-600 font-medium">ISO 9001</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80"
                alt="Medical professional providing emergency care"
                width={800}
                height={900}
                className="w-full h-auto"
                priority
              />
              {/* Overlay Stats Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white rounded-2xl shadow-lg p-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-teal-600 mb-1">15min</div>
                    <div className="text-xs text-slate-600 font-medium">Avg Response</div>
                  </div>
                  <div className="text-center border-l border-r border-slate-200">
                    <div className="text-3xl font-bold text-teal-600 mb-1">99.8%</div>
                    <div className="text-xs text-slate-600 font-medium">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-teal-600 mb-1">24/7</div>
                    <div className="text-xs text-slate-600 font-medium">Availability</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-teal-600 rounded-full opacity-20 blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
