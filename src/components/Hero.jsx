import React from 'react';
import { LivyMacBookHero } from './LivyMacBookHero';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 md:pt-20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10">
          
          {/* Left Column: Clean, Focused Intro */}
          <div className="text-center lg:text-left lg:w-5/12 flex flex-col items-center lg:items-start">
            <div className="relative w-24 h-24 md:w-28 md:h-28 mb-6 group">
              <div className="w-full h-full rounded-full p-0.5 bg-gradient-to-tr from-theme-primary/70 to-indigo-500/40 shadow-lg">
                <img 
                  src="/assets/profile.jpeg" 
                  alt="Vijay Raghuwanshi" 
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105 bg-white dark:bg-gray-900"
                />
              </div>
            </div>

            <h1 data-aos="fade-up" className="text-4xl lg:text-5xl xl:text-6xl font-black mb-3 tracking-tight bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
              Vijay Raghuwanshi
            </h1>

            <h2 data-aos="fade-up" data-aos-delay="80" className="text-base md:text-lg font-semibold text-theme-primary dark:text-blue-400 mb-3 tracking-wide">
              Backend · Big Data · AI Engineer
            </h2>

            <p data-aos="fade-up" data-aos-delay="120" className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-7 max-w-md leading-relaxed">
              4+ years building scalable distributed systems, data platforms, and AI-powered products.
            </p>

            {/* Primary CTA + Secondary CTA + Compact Icon Links */}
            <div data-aos="fade-up" data-aos-delay="160" className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary-custom px-5 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2 shadow-lg hover:shadow-theme-primary/25 cursor-pointer"
              >
                <i className="fas fa-paper-plane text-xs" /> Get in Touch
              </button>
              <a 
                href="/assets/Vijay_Raghuwanshi_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 hover:border-theme-primary text-gray-700 dark:text-gray-200 hover:text-theme-primary dark:hover:text-white font-medium text-sm flex items-center gap-2 transition-all bg-white/70 dark:bg-gray-800/60 backdrop-blur-sm"
              >
                <i className="fas fa-download text-xs text-theme-primary dark:text-blue-400" /> Resume
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a 
                  href="https://github.com/ErVijayRaghuwanshi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-700 hover:border-theme-primary text-gray-700 dark:text-gray-300 hover:text-theme-primary dark:hover:text-white flex items-center justify-center transition-all bg-white/70 dark:bg-gray-800/60 backdrop-blur-sm"
                >
                  <i className="fab fa-github text-base" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/ervijayraghuwanshi/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-10 h-10 rounded-xl border border-gray-300 dark:border-gray-700 hover:border-theme-primary text-gray-700 dark:text-gray-300 hover:text-theme-primary dark:hover:text-white flex items-center justify-center transition-all bg-white/70 dark:bg-gray-800/60 backdrop-blur-sm"
                >
                  <i className="fab fa-linkedin text-base" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D MacBook Showcase */}
          <div data-aos="fade-up" data-aos-delay="180" className="w-full lg:w-7/12 flex justify-center">
            <LivyMacBookHero />
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 md:mt-14 text-center animate-bounce">
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label="Scroll to About Section"
            className="cursor-pointer"
          >
            <i className="fas fa-chevron-down text-lg text-gray-400 hover:text-theme-primary transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
};
