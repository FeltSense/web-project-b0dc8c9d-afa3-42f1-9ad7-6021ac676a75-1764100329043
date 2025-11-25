'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-6">
            Pre-Order AntiVenom Today
          </h2>
          <p className="text-lg md:text-xl text-slate-500">
            Get lifetime access at our special pre-order price. Limited time offer for early supporters.
          </p>
        </div>

        {/* Single Centered Pricing Card */}
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md transition-all duration-300">
            {/* Badge */}
            <div className="inline-block bg-amber-400 text-slate-900 text-sm font-semibold px-4 py-1 rounded-full mb-6">
              Limited Pre-Order
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">$29</span>
                <span className="text-slate-500">one-time</span>
              </div>
              <p className="text-slate-500 mt-2">Lifetime access included</p>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <div className="bg-teal-50 rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-500">Complete venom identification system</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-teal-50 rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-500">Emergency response protocols</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-teal-50 rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-500">24/7 expert support access</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-teal-50 rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-500">Lifetime updates & improvements</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-teal-50 rounded-full p-1 mt-0.5">
                  <Check className="w-4 h-4 text-teal-600" />
                </div>
                <span className="text-slate-500">Priority feature requests</span>
              </li>
            </ul>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Pre-Order Now - $29
            </button>

            <p className="text-center text-sm text-slate-500 mt-4">
              Secure payment powered by Stripe
            </p>
          </div>
        </div>

        {/* Trust Elements */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-600" />
              <span className="text-sm">30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-600" />
              <span className="text-sm">Secure checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-600" />
              <span className="text-sm">Instant access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
