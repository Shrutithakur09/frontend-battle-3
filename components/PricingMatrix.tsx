'use client';

import { useEffect, useRef, useState } from 'react';
import {
  pricingMatrix,
  calculatePrice,
  formatMonthlyPrice,
} from '@/lib/pricing-config';
import Image from 'next/image';

export function PricingMatrix() {
  const [currency, setCurrency] = useState<'INR' | 'USD' | 'EUR'>('INR');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(
    'monthly'
  );
  const priceRefsRef = useRef<{ [key: string]: HTMLSpanElement | null }>({});

  // Update price text nodes only (zero global re-renders)
  useEffect(() => {
    const currencyData = pricingMatrix.currencies[currency];

    Object.entries(pricingMatrix.tiers).forEach(([tierKey, tier]) => {
      const calculatedPrice = calculatePrice(
        tier.basePrice,
        currencyData.rate,
        billingCycle
      );

      const priceElement = priceRefsRef.current[`${tierKey}-price`];
      const billingElement = priceRefsRef.current[`${tierKey}-billing`];

      if (priceElement) {
        priceElement.textContent = formatMonthlyPrice(
          calculatedPrice,
          currencyData.symbol
        );
      }

      if (billingElement) {
        billingElement.textContent = billingCycle === 'annual' ? '/year' : '/month';
      }
    });
  }, [currency, billingCycle]);

  return (
    <section
      id="pricing"
      className="w-full py-16 md:py-24 bg-gradient-to-b from-white via-[var(--color-arctic)] to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 animate-entry-hero">
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your automation needs. All plans include
            a 14-day free trial.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12 animate-entry-subtitle">
          {/* Currency Selector */}
          <div className="flex gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
            {Object.entries(pricingMatrix.currencies).map(([code]) => (
              <button
                key={code}
                onClick={() =>
                  setCurrency(code as 'INR' | 'USD' | 'EUR')
                }
                className={`px-4 py-2 rounded transition-all duration-200 font-mono font-semibold ${
                  currency === code
                    ? 'bg-[var(--color-forsythia)] text-gray-900 shadow-md'
                    : 'bg-transparent text-gray-600 hover:text-gray-900'
                }`}
                aria-label={`Select ${code} pricing`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Billing Cycle Toggle */}
          <div className="flex gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded transition-all duration-200 font-mono font-semibold ${
                billingCycle === 'monthly'
                  ? 'bg-[var(--color-forsythia)] text-gray-900 shadow-md'
                  : 'bg-transparent text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Select monthly billing"
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded transition-all duration-200 font-mono font-semibold ${
                billingCycle === 'annual'
                  ? 'bg-[var(--color-forsythia)] text-gray-900 shadow-md'
                  : 'bg-transparent text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Select annual billing"
            >
              Annual
              <span className="ml-2 text-sm bg-[var(--color-saffron)] text-white rounded px-2 py-0.5 inline-block">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 animate-entry-cards">
          {Object.entries(pricingMatrix.tiers).map(([tierKey, tier]) => (
            <div
              key={tierKey}
              className={`feature-card rounded-xl border-2 transition-all duration-300 ${
                tier.popular
                  ? 'border-[var(--color-forsythia)] bg-gradient-to-b from-white to-[var(--color-arctic)] shadow-xl scale-105 md:scale-110'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[var(--color-forsythia)] text-gray-900 px-4 py-1 rounded-full font-mono font-bold text-sm">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Tier Name */}
                <h3 className="text-2xl font-mono font-bold text-gray-900 mb-2">
                  {tier.name}
                </h3>
                <p className="text-gray-600 text-sm mb-6">{tier.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <span
                    ref={(el) => {
                      if (el) priceRefsRef.current[`${tierKey}-price`] = el;
                    }}
                    className="text-4xl font-mono font-bold text-gray-900"
                  >
                    {formatMonthlyPrice(
                      calculatePrice(tier.basePrice, 1, billingCycle),
                      pricingMatrix.currencies.INR.symbol
                    )}
                  </span>
                  <span
                    ref={(el) => {
                      if (el) priceRefsRef.current[`${tierKey}-billing`] = el;
                    }}
                    className="text-gray-600 ml-2"
                  >
                    /month
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-6 rounded-lg font-mono font-bold transition-all duration-200 mb-8 ${
                    tier.popular
                      ? 'bg-[var(--color-forsythia)] text-gray-900 hover:shadow-lg hover:scale-105'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                  aria-label={`Select ${tier.name} plan`}
                >
                  {tier.cta}
                </button>

                {/* Features List */}
                <div className="space-y-3 border-t border-gray-200 pt-8">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <svg
                        className="w-5 h-5 text-[var(--color-forsythia)] flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200 bg-gray-50">
                <th className="text-left py-4 px-4 font-mono font-bold text-gray-900">
                  Feature
                </th>
                {Object.entries(pricingMatrix.tiers).map(([, tier]) => (
                  <th
                    key={tier.name}
                    className="text-center py-4 px-4 font-mono font-bold text-gray-900"
                  >
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                'Automations',
                'Integrations',
                'Support',
                'Data Retention',
                'API Access',
              ].map((feature) => (
                <tr key={feature} className="border-b border-gray-200">
                  <td className="py-4 px-4 font-medium text-gray-900">
                    {feature}
                  </td>
                  {Object.entries(pricingMatrix.tiers).map(([, tier]) => (
                    <td
                      key={`${tier.name}-${feature}`}
                      className="text-center py-4 px-4 text-gray-700"
                    >
                      <svg
                        className="w-5 h-5 text-[var(--color-forsythia)] mx-auto"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
