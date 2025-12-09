import React from 'react';
import { Users, Rocket, GraduationCap, TrendingUp } from 'lucide-react';

const EcosystemSection = () => {
  return (
    <section className="relative mx-auto w-full md:w-[1520px] bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2">
            Empowering <span className="text-green-500">One Enabler</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg font-medium">
            In innovation ecosystem is Equal to
          </p>
        </div>

        {/* --- DIAGRAM SECTION --- */}
        <div className="relative flex flex-col items-center w-full">        
          {/* 1. Top Central Icon (The Enabler) */}
          <div className="hidden md:block z-10 bg-white p-1.5 sm:p-2 rounded-full border-2 sm:border-4 border-green-100 shadow-sm mb-2 animate-pulse">
            <div className="bg-green-500 rounded-full p-2 sm:p-3 text-white">
              <img src="/src/images/empower.svg" alt="Enabler Icon" className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
            </div>
          </div>

          {/* 2. Connector Lines (Desktop Only) */}
          <div className="hidden md:flex w-full max-w-4xl justify-center h-12 lg:h-16 relative -mt-4 mb-4 lg:mb-6 line-animate">
            {/* Left Branch */}
            <div className="flex-1 h-full border-t-2 border-l-2 border-dashed border-green-400 rounded-tl-3xl translate-y-1/2" />
            {/* Center Connector (Vertical) */}
            <div className="h-1/2 border-l-2 border-dashed border-green-400" />
            {/* Right Branch */}
            <div className="flex-1 h-full border-t-2 border-r-2 border-dashed border-green-400 rounded-tr-3xl translate-y-1/2" />
          </div>

          {/* 3. Bottom Cards Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full max-w-5xl">
            {/* Card 1: Supporting */}
            <div className="eco-card flex items-center gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 border border-green-500 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="min-w-[40px] sm:min-w-[50px]">
                <img src="/src/images/support.svg" alt="Supporting Icon" className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-base sm:text-lg">Supporting</p>
                <p className="text-green-600 font-bold text-lg sm:text-xl">25+ Innovators</p>
              </div>
            </div>

            {/* Card 2: Educating */}
            <div className="eco-card flex items-center gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 border border-green-500 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="min-w-[40px] sm:min-w-[50px]">
                <img src="/src/images/scholar.svg" alt="Educating Icon" className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-base sm:text-lg">Educating</p>
                <p className="text-green-600 font-bold text-lg sm:text-xl">250+ Students</p>
              </div>
            </div>

            {/* Card 3: Enabling Innovation */}
            <div className="eco-card flex items-center gap-3 sm:gap-4 p-4 sm:p-5 lg:p-6 border border-green-500 rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:col-span-2 md:col-span-1">
              <div className="min-w-[40px] sm:min-w-[50px]">
                <img src="/src/images/growth.svg" alt="Innovation Icon" className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-base sm:text-lg">Enabling Innovation</p>
                <p className="text-green-600 font-bold text-lg sm:text-xl">Growth Within 50 km</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;