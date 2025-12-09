import React from 'react';

const CommunitySection = () => {
  return (
    <section className="relative h-[450px] md:min-h-screen mx-auto w-full md:w-[1520px] py-8 md:py-12 overflow-hidden px-4 sm:px-0">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* 1. HEADER (kept inside a container for alignment) */}
      <div className="mb-6 sm:mb-8 text-justify">
        <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold uppercase tracking-wide text-gray-900">
          C<span className="text-green-500">U</span>MM<span className="text-green-500 inline-block pb-1 text-2xl sm:text-4xl transform rotate-180">U</span>NITY
        </h2>
      </div>

      {/* 2. MAIN WIDE CONTAINER (Relative parent for absolute elements) */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6">
        {/* Gradient blur effect between MEET UPS and leaf */}
        <div className="hidden lg:block absolute -left-32 top-[40%] -translate-y-1/2 h-64 w-96 pointer-events-none">
          <div 
            className="w-full h-full"
            style={{
              background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.3) 0%, rgba(55, 187, 78, 0.55) 50%, rgba(255, 255, 255, 0) 100%)',
              filter: 'blur(64px)',
              transform: 'translateZ(0)' // Force hardware acceleration
            }}
          />
        </div>
        {/* LEFT VERTICAL TEXT (MEET UPS) - Absolute Left */}
        <div className=" lg:flex flex-col items-center gap-4 absolute -left-[12px] top-[64px] -translate-y-1/2 z-20">
           
             
            <span 
              className="text-xs font-bold tracking-[0.3em] text-green-600 uppercase"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              MEET UPS
            </span>
              <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
             </svg>
        </div>

        {/* 3. THE LEAF IMAGE (Full Width, Decreased Height) */}
        <div 
          className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden"
          // FLIPPED THE RADIUS: Top-Left & Bottom-Right are now the big curves
          style={{ 
            borderRadius: '15px 8px 150px 8px',
          }}
        >
          
          {/* IMAGE LAYER */}
          <img 
            src="/src/images/hero.svg" 
            alt="Community Gathering" 
            className="hidden md:block absolute inset-0 w-full h-full object-cover"
          />

           <img 
            src="/src/images/image.png" 
            alt="Community Gathering" 
            className="block md:hidden absolute inset-0 w-full h-full object-cover"
          />

          {/* GRADIENT SHADING LAYER */}
          <div 
            className="absolute inset-0 pointer-events-none"
            
          />
        </div>

        {/* RIGHT VERTICAL TEXT (JOIN US) - Absolute Right */}
        <div className="lg:flex flex-col items-center gap-4 absolute -right-2 md:right-2 top-1/2 -translate-y-1/2 z-20">
            <span 
              className="text-xs md:text-md font-bold tracking-[0.3em] text-gray-400 uppercase"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              JOIN US
            </span>
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
        </div>

        {/* 4. BUTTON (OUTSIDE the leaf structure) */}
        <div className="hidden md:block absolute -bottom-4 sm:-bottom-6 right-4 sm:right-10 lg:-right-5 z-30">
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-full font-semibold text-xs sm:text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105">
            Fund Our Initiatives
            <svg className="w-3 h-3 sm:w-4 sm:h-4" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0 L14 8 L8 16 L8 10 L2 10 L2 6 L8 6 Z"/>
            </svg>
          </button>
        </div>

        <div className="block md:hidden absolute -bottom-15 right-28 z-30">
           <button className="bg-green-500 hover:bg-green-600 text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-full font-semibold text-xs sm:text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105">
            Fund Our Initiatives
            <svg className="w-3 h-3 sm:w-4 sm:h-4" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0 L14 8 L8 16 L8 10 L2 10 L2 6 L8 6 Z"/>
            </svg>
          </button>
        </div>

      </div>
      </div>
    </section>
  );
};

export default CommunitySection;