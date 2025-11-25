'use client';

import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const quickLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' }
  ];

  const services = [
    { label: 'Emergency Care', href: '#services' },
    { label: 'Poison Control', href: '#services' },
    { label: 'Antivenom Treatment', href: '#services' },
    { label: '24/7 Hotline', href: '#contact' }
  ];

  const resources = [
    { label: 'Prevention Guide', href: '#services' },
    { label: 'First Aid Tips', href: '#services' },
    { label: 'FAQ', href: '#contact' },
    { label: 'Contact Us', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column - Wider */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="currentColor" />
              </div>
              <span className="text-2xl font-bold text-white">AntiVenom</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Professional emergency antivenom treatment and poison control services. Available 24/7 to protect your health and save lives.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors duration-300">
                <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-sm">+1 (234) 567-8900</span>
              </a>
              <a href="mailto:help@antivenom.com" className="flex items-center gap-3 text-slate-400 hover:text-teal-400 transition-colors duration-300">
                <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-sm">help@antivenom.com</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-teal-400" />
                </div>
                <span className="text-sm">San Francisco, CA 94103</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link 
                    href={service.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm inline-block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <Link 
                    href={resource.href}
                    className="text-slate-400 hover:text-teal-400 transition-colors duration-300 text-sm inline-block"
                  >
                    {resource.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="mt-12 p-6 bg-teal-600 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h4 className="text-white font-bold text-lg mb-1">24/7 Emergency Hotline</h4>
              <p className="text-teal-50 text-sm">Immediate assistance for venomous bites and poisoning</p>
            </div>
            <a 
              href="tel:911" 
              className="bg-white text-teal-600 hover:bg-teal-50 font-bold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Call Emergency: 911
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright */}
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} AntiVenom. All rights reserved. | Saving lives since 2020
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-slate-900 hover:bg-teal-600 rounded-lg flex items-center justify-center transition-all duration-300 group"
                  >
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors duration-300" />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <Link href="#" className="text-slate-500 hover:text-teal-400 text-sm transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="text-slate-500 hover:text-teal-400 text-sm transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
