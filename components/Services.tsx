'use client';

import { motion } from 'framer-motion';
import { Shield, Syringe, Activity, Phone } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Shield,
      title: 'Emergency Antivenom',
      description: '24/7 access to life-saving antivenom treatments with immediate response protocols.',
    },
    {
      icon: Syringe,
      title: 'Venom Immunotherapy',
      description: 'Advanced desensitization programs to build immunity against common venomous threats.',
    },
    {
      icon: Activity,
      title: 'Toxin Analysis',
      description: 'State-of-the-art diagnostic testing to identify venom types and severity levels.',
    },
    {
      icon: Phone,
      title: 'Expert Consultation',
      description: 'Direct access to toxicology specialists for immediate guidance and treatment plans.',
    },

  
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Life-Saving Venom Treatment
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto">
            Specialized care when every second counts. Our expert team delivers rapid response antivenom therapy.
          </p>
        </motion.div>

        <div className="relative flex items-center justify-center">
          {/* Central Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full bg-teal-600 flex items-center justify-center shadow-xl"
          >
            <Shield className="w-16 h-16 md:w-20 md:h-20 text-white" />
          </motion.div>

          {/* Orbiting Service Cards */}
          <div className="absolute inset-0 flex items-center justify-center">
            {services.map((service, index) => {
              const angle = (index * 90 - 45) * (Math.PI / 180);
              const radius = 280;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="absolute hidden lg:block"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 w-64 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mb-4">
                      <service.icon className="w-7 h-7 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Grid Fallback */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 lg:hidden">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mb-5">
                <service.icon className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
