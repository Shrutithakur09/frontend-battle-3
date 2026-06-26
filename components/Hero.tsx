'use client';

import { useEffect, useState } from 'react';

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[100vh] w-full flex items-center justify-center bg-white overflow-hidden">
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Premium Content */}
          <div className={`flex flex-col justify-center space-y-8 ${isLoaded ? 'animate-entry-hero' : 'opacity-0'}`}>
            {/* Eyebrow Text */}
            <div className={`flex items-center gap-2 ${isLoaded ? 'animate-entry-stats' : 'opacity-0'}`}>
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="font-mono text-sm font-bold text-blue-600 tracking-widest uppercase">
                Next-Gen AI Automation
              </span>
            </div>

            {/* Main Headline - Premium Gradient */}
            <div className={`space-y-4 ${isLoaded ? 'animate-entry-hero' : 'opacity-0'}`} style={{ animationDelay: '50ms' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-mono font-black leading-tight text-balance">
                <span className="gradient-text-primary block">
                  Transform
                </span>
                <span className="text-gray-900 block">
                  Your Data
                </span>
                <span className="gradient-text-primary block">
                  Workflows
                </span>
              </h1>
            </div>

            {/* Subheading */}
            <p className={`text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed ${isLoaded ? 'animate-entry-hero-delayed' : 'opacity-0'}`}>
              Eliminate manual errors, automate complex workflows, and unlock insights at scale with our
              <span className="font-semibold text-gray-900"> AI-driven platform</span>.
            </p>

            {/* Trust Badges */}
            <div className={`flex flex-col sm:flex-row sm:items-center gap-6 ${isLoaded ? 'animate-entry-stats' : 'opacity-0'}`} style={{ animationDelay: '150ms' }}>
              <div className="flex -space-x-3">
                {[
                  'bg-gradient-to-br from-blue-400 to-blue-600',
                  'bg-gradient-to-br from-purple-400 to-purple-600',
                  'bg-gradient-to-br from-cyan-400 to-cyan-600',
                  'bg-gradient-to-br from-orange-400 to-orange-600',
                ].map((gradient, i) => (
                  <div
                    key={i}
                    className={`w-11 h-11 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-mono font-bold shadow-md ${gradient}`}
                  >
                    {i + 1}K
                  </div>
                ))}
              </div>
              <div>
                <p className="font-mono text-gray-700 text-sm">
                  Trusted by <span className="font-bold text-gray-900">15,000+</span> teams worldwide
                </p>
                <p className="text-xs text-gray-500 mt-1">Join the automation revolution</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 pt-6 ${isLoaded ? 'animate-entry-cta' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <button className="button-primary group relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started Free
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              <button className="button-secondary group">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch Demo
                </span>
              </button>
            </div>

            {/* Stats Grid */}
            <div className={`grid grid-cols-3 gap-4 pt-8 border-t border-gray-200 ${isLoaded ? 'animate-entry-cards' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
              <div className="group cursor-pointer hover-lift-secondary">
                <p className="text-4xl font-mono font-black gradient-text-primary">99.9%</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-2 font-mono">Uptime SLA</p>
              </div>
              <div className="group cursor-pointer hover-lift-secondary">
                <p className="text-4xl font-mono font-black gradient-text-accent">200+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-2 font-mono">Integrations</p>
              </div>
              <div className="group cursor-pointer hover-lift-secondary">
                <p className="text-4xl font-mono font-black text-blue-600">24/7</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-2 font-mono">Support</p>
              </div>
            </div>
          </div>

          {/* Right: Visual - Floating Cards */}
          <div className={`relative hidden lg:flex items-center justify-center h-96 lg:h-auto ${isLoaded ? 'animate-entry-cards' : 'opacity-0'}`} style={{ animationDelay: '250ms' }}>
            <div className="relative w-full max-w-md">
              {/* Card 1 - Top Left */}
              <div className="absolute -top-8 -left-12 w-72 p-6 bg-white rounded-2xl shadow-2xl border border-gray-100 hover-lift-primary group cursor-pointer z-20">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center p-2 group-hover:shadow-lg transition-shadow">
                      <img src="/svg/arrow-trending-up.svg" alt="trending" className="w-6 h-6 invert" />
                    </div>
                    <div>
                      <p className="font-mono font-bold text-gray-900 text-sm">Performance</p>
                      <p className="text-xs text-gray-500">Real-time metrics</p>
                    </div>
                  </div>
                  <span className="text-lg font-mono font-bold text-green-600">+42%</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-400 rounded-full w-full"></div>
                  <p className="text-xs text-gray-400 font-mono">↑ Efficiency improvement</p>
                </div>
              </div>

              {/* Card 2 - Bottom Right */}
              <div className="absolute bottom-0 right-0 w-80 p-6 bg-white rounded-2xl shadow-2xl border border-gray-100 hover-lift-primary group cursor-pointer z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center p-2 group-hover:shadow-lg transition-shadow">
                    <img src="/svg/chart-pie.svg" alt="chart" className="w-6 h-6 invert" />
                  </div>
                  <div>
                    <p className="font-mono font-bold text-gray-900 text-sm">Analytics</p>
                    <p className="text-xs text-gray-500">Data-driven insights</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs font-bold text-gray-900">API Calls</span>
                    <span className="text-xs font-mono text-gray-500">2.5M/day</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Card 3 - Center Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-lg text-white font-mono font-bold text-sm text-center z-30 whitespace-nowrap animate-pulse">
                ⚡ 10x Faster Workflows
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 ${isLoaded ? 'animate-bounce' : 'opacity-0'}`}>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
