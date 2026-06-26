'use client';

import { useEffect, useState } from 'react';

const featuresList = [
  {
    id: 'automation',
    title: 'Intelligent Automation',
    description: 'Automatically handle repetitive tasks with AI-powered workflows that learn and adapt to your business patterns.',
    icon: 'cog-8-tooth.svg',
    color: 'from-blue-500 to-blue-600',
    stat: '10x faster'
  },
  {
    id: 'seamless',
    title: 'Seamless Integration',
    description: 'Connect to 200+ platforms and services. Build complex workflows without writing code using our visual editor.',
    icon: 'link.svg',
    color: 'from-purple-500 to-purple-600',
    stat: '1-click setup'
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    description: 'Get real-time insights into your automation performance, ROI metrics, and process optimization opportunities.',
    icon: 'chart-pie.svg',
    color: 'from-pink-500 to-pink-600',
    stat: 'Real-time'
  },
  {
    id: 'scalable',
    title: 'Enterprise Scalability',
    description: 'Handle millions of automation tasks per day with our distributed infrastructure and guaranteed uptime.',
    icon: 'cube-16-solid.svg',
    color: 'from-orange-500 to-orange-600',
    stat: '99.9% SLA'
  },
  {
    id: 'security',
    title: 'Bank-Grade Security',
    description: 'Enterprise-level security with SOC 2 compliance, encryption, and dedicated compliance support.',
    icon: 'arrow-path.svg',
    color: 'from-green-500 to-green-600',
    stat: 'SOC 2 Type II'
  },
  {
    id: 'support',
    title: 'Expert Support',
    description: 'Get 24/7 support from our team of automation experts. Average response time under 2 minutes.',
    icon: 'search.svg',
    color: 'from-indigo-500 to-indigo-600',
    stat: 'Always on'
  },
];

export function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative w-full py-20 md:py-32 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Subtle background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-40 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isLoaded ? 'animate-entry-hero' : 'opacity-0'}`}>
          <div className="inline-block mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-mono font-bold uppercase tracking-wide">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Powerful Features
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-mono font-black text-gray-900 mb-6 leading-tight">
            Everything You Need to
            <span className="block gradient-text-primary">Automate at Scale</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From intelligent automation to enterprise security, our platform provides all the tools and features needed to transform your business processes.
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div className={`hidden lg:block ${isLoaded ? 'animate-entry-cards' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
          <div className="grid grid-cols-3 gap-6">
            {featuresList.map((feature, idx) => (
              <div
                key={feature.id}
                className={`feature-card group cursor-pointer transition-all duration-200 ease-out ${
                  activeIndex === idx ? 'feature-card-active ring-2 ring-blue-500' : ''
                }`}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                {/* Icon Badge */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center p-3 mb-4 group-hover:shadow-lg group-hover:scale-110 transition-all duration-150`}>
                  <img src={`/svg/${feature.icon}`} alt={feature.title} className="w-7 h-7 invert" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-mono font-bold text-gray-900 mb-2 group-hover:gradient-text-primary transition-all duration-200">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Stat Badge */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wide">
                    {feature.stat}
                  </span>
                  <svg className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Carousel */}
        <div className={`lg:hidden ${isLoaded ? 'animate-entry-cards' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
          <div className="overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-4 pb-4">
              {featuresList.map((feature) => (
                <div
                  key={feature.id}
                  className="feature-card flex-shrink-0 w-80 snap-center"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center p-3 mb-4`}>
                    <img src={`/svg/${feature.icon}`} alt={feature.title} className="w-7 h-7 invert" />
                  </div>

                  <h3 className="text-xl font-mono font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-xs font-mono font-bold text-gray-500 uppercase">
                      {feature.stat}
                    </span>
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`flex justify-center gap-4 mt-16 ${isLoaded ? 'animate-entry-cta' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
          <button className="button-primary">
            Explore All Features
            <span className="ml-2">→</span>
          </button>
          <button className="button-outline">
            Watch Feature Demo
          </button>
        </div>
      </div>
    </section>
  );
}
