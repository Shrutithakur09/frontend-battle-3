'use client';

import { useEffect, useRef, useState } from 'react';

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'forsythia' | 'saffron' | 'nocturnal';
  details: string[];
  spanCols?: number;
  spanRows?: number;
}

const features: Feature[] = [
  {
    id: 'automation',
    title: 'Intelligent Automation',
    description: 'Automate repetitive workflows with AI-powered precision',
    icon: '/svg/arrow-path.svg',
    color: 'forsythia',
    details: [
      'ML-powered task detection',
      'Automatic workflow optimization',
      'Real-time performance monitoring',
    ],
    spanCols: 1,
    spanRows: 1,
  },
  {
    id: 'integration',
    title: 'Seamless Integrations',
    description: 'Connect 200+ apps and services effortlessly',
    icon: '/svg/link.svg',
    color: 'saffron',
    details: [
      'Pre-built connectors',
      'Custom API support',
      'Webhook capabilities',
    ],
    spanCols: 1,
    spanRows: 1,
  },
  {
    id: 'analytics',
    title: 'Advanced Analytics',
    description: 'Gain insights from real-time data dashboards',
    icon: '/svg/chart-pie.svg',
    color: 'nocturnal',
    details: [
      'Custom visualizations',
      'Historical data analysis',
      'Performance metrics',
    ],
    spanCols: 1,
    spanRows: 1,
  },
  {
    id: 'security',
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance standards',
    icon: '/svg/cog-8-tooth.svg',
    color: 'forsythia',
    details: [
      'AES-256 encryption',
      'SOC 2 Type II certified',
      'GDPR compliant',
    ],
    spanCols: 2,
    spanRows: 1,
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    description: 'Work together seamlessly with advanced permissions',
    icon: '/svg/cube-16-solid.svg',
    color: 'saffron',
    details: [
      'Real-time collaboration',
      'Granular permissions',
      'Activity logs',
    ],
    spanCols: 1,
    spanRows: 1,
  },
];

const colorMap = {
  forsythia: {
    bg: 'from-[var(--color-forsythia)]',
    text: 'text-[var(--color-forsythia)]',
    border: 'border-[var(--color-forsythia)]',
    light: 'bg-[rgba(255,200,1,0.1)]',
  },
  saffron: {
    bg: 'from-[var(--color-saffron)]',
    text: 'text-[var(--color-saffron)]',
    border: 'border-[var(--color-saffron)]',
    light: 'bg-[rgba(255,153,50,0.1)]',
  },
  nocturnal: {
    bg: 'from-[var(--color-nocturnal)]',
    text: 'text-[var(--color-nocturnal)]',
    border: 'border-[var(--color-nocturnal)]',
    light: 'bg-[rgba(17,76,90,0.1)]',
  },
};

export function BentoAccordion() {
  const [activeId, setActiveId] = useState<string>(features[0].id);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track screen size for responsive layout
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    const resizeObserver = new ResizeObserver(checkMobile);
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="features"
      className="w-full py-16 md:py-24 bg-white"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 animate-entry-hero">
          <h2 className="text-4xl md:text-5xl font-mono font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to automate your workflows and scale your
            operations.
          </p>
        </div>

        {/* Desktop: Bento Grid */}
        {!isMobile && (
          <div className="hidden lg:grid gap-6 animate-entry-cards" style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: 'minmax(200px, auto)',
          }}>
            {features.map((feature) => (
              <div
                key={feature.id}
                className={`feature-card rounded-xl overflow-hidden cursor-pointer group relative ${
                  activeId === feature.id
                    ? `border-2 ${colorMap[feature.color].border} ${colorMap[feature.color].light}`
                    : 'border-2 border-gray-200'
                }`}
                onClick={() => setActiveId(feature.id)}
                style={{
                  gridColumn: `span ${feature.spanCols || 1}`,
                  gridRow: `span ${feature.spanRows || 1}`,
                }}
                role="button"
                tabIndex={0}
                aria-pressed={activeId === feature.id}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveId(feature.id);
                  }
                }}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${colorMap[feature.color].bg} to-transparent opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                {/* Content */}
                <div className="relative p-6 h-full flex flex-col">
                  {/* Icon */}
                  <div className={`mb-4 w-12 h-12 flex items-center justify-center rounded-lg ${colorMap[feature.color].light}`}>
                    <img
                      src={feature.icon}
                      alt=""
                      className={`w-6 h-6 ${colorMap[feature.color].text}`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-mono font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 flex-grow">
                    {feature.description}
                  </p>

                  {/* Hover indicator */}
                  <div className={`mt-4 text-sm font-mono ${colorMap[feature.color].text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    Click to expand →
                  </div>

                  {/* Active state detail */}
                  {activeId === feature.id && (
                    <div className="mt-4 pt-4 border-t border-gray-200 animate-slideInUp">
                      <ul className="space-y-2">
                        {feature.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-700 flex items-center gap-2"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${colorMap[feature.color].bg}`}></span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mobile & Tablet: Accordion */}
        {isMobile && (
          <div className="space-y-3 animate-entry-cards">
            {features.map((feature, idx) => {
              const isOpen = activeId === feature.id;
              return (
                <div
                  key={feature.id}
                  className={`border-2 rounded-lg overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? `${colorMap[feature.color].border} ${colorMap[feature.color].light}`
                      : 'border-gray-200'
                  }`}
                >
                  {/* Accordion Trigger */}
                  <button
                    onClick={() => setActiveId(feature.id)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${feature.id}`}
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className={`w-10 h-10 flex items-center justify-center rounded-lg flex-shrink-0 ${colorMap[feature.color].light}`}>
                        <img
                          src={feature.icon}
                          alt=""
                          className={`w-5 h-5 ${colorMap[feature.color].text}`}
                        />
                      </div>
                      <div>
                        <h3 className="font-mono font-bold text-gray-900">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    </div>

                    {/* Chevron Icon */}
                    <div
                      className={`flex-shrink-0 w-5 h-5 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <img
                        src="/svg/chevron-down.svg"
                        alt=""
                        className={`w-5 h-5 ${colorMap[feature.color].text}`}
                      />
                    </div>
                  </button>

                  {/* Accordion Panel */}
                  <div
                    id={`panel-${feature.id}`}
                    className={`accordion-panel ${isOpen ? 'open' : ''}`}
                  >
                    <div className="px-6 py-4 border-t border-current border-opacity-10 bg-gray-50">
                      <p className="text-gray-700 mb-4">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-gray-700 flex items-center gap-2"
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${colorMap[feature.color].bg}`}></span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
