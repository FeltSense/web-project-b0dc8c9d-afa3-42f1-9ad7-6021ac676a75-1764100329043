'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: 'b0dc8c9d-afa3-42f1-9ad7-6021ac676a75',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-white mb-6">
            Get Emergency Support Now
          </h2>
          <p className="text-xl text-slate-300">
            Our toxicology experts are standing by 24/7. Reach out for immediate consultation or emergency treatment guidance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Emergency Contact Cards */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-teal-50 rounded-xl p-3 flex-shrink-0">
                  <Phone className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                    Emergency Hotline
                  </h3>
                  <p className="text-slate-500 mb-3">
                    Call immediately for urgent cases
                  </p>
                  <a href="tel:1-800-ANTIVENOM" className="text-2xl font-bold text-teal-600 hover:text-teal-700 transition-colors duration-300">
                    1-800-ANTIVENOM
                  </a>
                  <p className="text-sm text-amber-400 font-semibold mt-2">
                    Available 24/7/365
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-teal-50 rounded-xl p-3 flex-shrink-0">
                  <Mail className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                    Email Support
                  </h3>
                  <p className="text-slate-500 mb-3">
                    For non-urgent inquiries
                  </p>
                  <a href="mailto:support@antivenom.com" className="text-lg font-semibold text-teal-600 hover:text-teal-700 transition-colors duration-300">
                    support@antivenom.com
                  </a>
                  <p className="text-sm text-slate-500 mt-2">
                    Response within 2 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-teal-50 rounded-xl p-3 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                    Treatment Centers
                  </h3>
                  <p className="text-slate-500 mb-3">
                    Visit our specialized facilities
                  </p>
                  <p className="text-slate-900 font-semibold">
                    450 Medical Plaza Drive
                  </p>
                  <p className="text-slate-500">
                    San Francisco, CA 94102
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-start gap-4">
                <div className="bg-teal-50 rounded-xl p-3 flex-shrink-0">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-2">
                    Operating Hours
                  </h3>
                  <div className="space-y-2 text-slate-500">
                    <p><span className="font-semibold text-slate-900">Emergency Line:</span> 24/7</p>
                    <p><span className="font-semibold text-slate-900">Walk-in Clinic:</span> Mon-Fri 8AM-8PM</p>
                    <p><span className="font-semibold text-slate-900">Weekend Clinic:</span> Sat-Sun 9AM-5PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 lg:p-10">
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight leading-[1.3] text-slate-900 mb-6">
              Request a Consultation
            </h3>

            {status === 'success' ? (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center">
                <CheckCircle className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Message Received!
                </h4>
                <p className="text-slate-600">
                  Our team will contact you within 2 hours. For immediate emergencies, please call our hotline.
                </p>
              </div>
            ) : status === 'error' ? (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center mb-6">
                <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  Submission Failed
                </h4>
                <p className="text-slate-600 mb-4">
                  Please try again or call our emergency hotline.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-teal-600 hover:text-teal-700 font-semibold transition-colors duration-300"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={status === 'loading'}
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 text-slate-900 placeholder:text-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={status === 'loading'}
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 text-slate-900 placeholder:text-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    disabled={status === 'loading'}
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 text-slate-900 placeholder:text-slate-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    disabled={status === 'loading'}
                    className="w-full rounded-xl border border-slate-200 focus:ring-2 py-4 px-5 focus:border-teal-600 focus:ring-teal-600 text-slate-900 placeholder:text-slate-400 transition-all duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="Please describe your situation or inquiry..."
                  ></textarea>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-amber-600">⚠️ Medical Emergency?</span> If this is a life-threatening situation, please call 911 or our emergency hotline immediately at 1-800-ANTIVENOM.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </button>

                <p className="text-sm text-slate-500 text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-teal-50 px-6 py-3 rounded-full">
            <div className="w-2 h-2 bg-teal-600 rounded-full animate-pulse"></div>
            <p className="text-sm font-semibold text-slate-900">
              Certified by the American Association of Poison Control Centers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
