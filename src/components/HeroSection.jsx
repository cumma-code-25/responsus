// src/components/Hero.tsx
import React from "react";
import orangeShapeBg from "../images/phoenix.png"; // Make sure to adjust the path
import bluePatchBg from "../images/patch.png";
import { ThumbsUp } from "./icons/ThumbsUp";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex w-full md:w-[1520px] mx-auto items-center pt-20 overflow-hidden px-4 sm:px-6" // Added responsive width and padding
      style={{
        background:
          "radial-gradient(circle at top right, #d1fae5 0%, rgba(209, 220, 189, 0) 60%)",
      }}
    >
      <div className="grid max-w-7xl mx-auto gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center w-full">
        {/* Left text block */}
        <div className="relative flex flex-col items-start z-30">
          <h1 className="mt-8 md:mt-0 text-3xl sm:text-5xl md:text-6xl font-bold leading-tight text-green-600 lg:text-8xl font-sans">
            Equipping <span className="text-gray-800">Enablers</span>
            <span className="inline-block ml-2 align-middle">
              <img src="/src/images/on.svg" alt="" className="w-10 sm:w-12 md:w-16 h-auto" />
            </span>
          </h1>

          <div className="mt-6 sm:mt-8 md:mt-10 ml-0 sm:ml-18 mb-8 sm:mb-12">
            <button className="rounded-full bg-green-600 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-lg hover:bg-emerald-600 hover:shadow-xl transition-all flex items-center gap-2">
              CONTRIBUTE NOW
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0 L14 8 L8 16 L8 10 L2 10 L2 6 L8 6 Z" />
              </svg>
            </button>
          </div>

          <div className="mt-6 sm:mt-8 space-y-6">
           <div className="relative ml-0 sm:ml-16 md:ml-24">

            <img src="/src/images/arrow2.png" alt="Arrow" className="hidden sm:block absolute -top-[83px] -left-[79px] w-[89px] h-[120px] transform scale-x-[1]" />

            <p className="text-sm-center text-lg sm:text-xl text-gray-800 font-medium leading-snug pl-10 sm:pl-2">
              They need equipped enablers.
              <br />
              <span className="font-bold">You make it possible.</span>
            </p>
          </div>
         
          <div className="relative sm:absolute bottom-0 left-0 sm:left-1/2 sm:-translate-x-1/2 md:translate-x-[-20%] md:left-[95%] z-30 w-max text-left mt-8 sm:mt-0">
                <img src="/src/images/twirl.svg" alt="" className="hidden sm:block -ml-36 relative h-14 top-24 rotate-[20deg]"/>
               <div className="text-sm-center flex items-start gap-2 ml-10 sm:-ml-[33px]">
                 <div className="text-lg sm:text-xl md:text-2xl font-medium text-gray-900 space-y-1 leading-tight font-sans">
                    <p>Rural women.</p>
                    <p>Transgender innovators.</p>
                    <p>First-gen founders.</p>
                 </div>
               </div>
            </div>

           
          </div>
        </div>

        {/* Right image cards section */}
        <div className="relative mt-8 lg:mt-0">
          {/* Main collage of profile cards */}
          <div className="flex items-center justify-center min-h-[400px] sm:min-h-[500px] md:min-h-[600px] p-4 sm:p-8 overflow-hidden">
            {/* Main Relative Container - Acts as the canvas */}
            <div className="relative w-full max-w-xl aspect-square md:aspect-[5/4]">
              {/* --- TOP PROFILE (The Host/Blue) --- */}
              <div
                className="absolute top-2 md:-top-10 left-1/2 -translate-x-1/2 w-48 sm:w-56 md:w-64 z-20"
                style={{ height: "auto" }}
              >
                {/* Blue Background Shape - Reduced height */}
                <div
                  className="absolute -rotate-2 rounded-sm shadow-sm z-0"
                  style={{ height: "calc(100% - 2rem)" }} // Reduced height
                />
                    <div
                      className="absolute -inset-3 bg-cover bg-no-repeat rotate-[-6deg] bg-blue-400 rounded-sm shadow-sm z-0"
                      style={{
                        backgroundImage: `url(${bluePatchBg})`,
                        height: "calc(100% - 1.5rem)",
                        top: "20px", // Reset top positioning
                        bottom: "1.5rem", // Push up from bottom
                      }}
                    ></div>

                {/* Image Container - Will extend outside the box */}
                      <div
                        className="relative z-10"
                        style={{
                          marginTop: "-2.9rem",
                          height: "160px md:180px", // Responsive height
                        }}
                      >
                        <img
                          src="/src/images/group2.png"
                          alt="Member 1"
                          className="w-full h-full object-contain" // Use h-full to fill container
                          style={{
                            transform: "rotate(1deg) translateY(-0.8rem)",
                          }}
                        />
                      </div>

                {/* Floating Elements for Top Profile */}
                <div className="absolute top-12 sm:top-15 -left-8 sm:-left-10 bg-orange-400 text-white p-1.5 sm:p-2 rounded-full border-2 border-black rotate-[-10deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-40 ">
                  <span className="font-bold text-lg sm:text-xl">•••</span>{" "}
                  {/* Chat Bubble Icon Placeholder */}
                </div>
                <div className="absolute left-[250px] sm:left-[270px] md:left-[295px] top-[80px] sm:top-[90px] md:top-[160px] -translate-x-[70%] z-10">
                  <svg
                    width="24"
                    height="22"
                    viewBox="0 0 32 29"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 sm:w-7 md:w-8"
                  >
                    <path
                      d="M4.11134 0.170005C2.02241 -0.612734 0.256002 11.1704 2.1748 11.1913C3.75589 11.2085 6.57937 1.0947 4.11134 0.170005Z"
                      fill="#231F1F"
                    />
                    <path
                      d="M27.3474 2.12429C23.6775 3.25017 11.1161 14.6752 12.0335 15.9962C13.0367 17.4403 25.4442 8.41357 29.1235 4.46981C30.5413 2.95079 29.5792 1.43909 27.3474 2.12429Z"
                      fill="#231F1F"
                    />
                    <path
                      d="M27.829 22.1305C25.9208 22.1879 20.3641 23.9922 16.8569 25.5737C16.672 25.6573 16.4926 25.7396 16.3206 25.8215C15.276 26.3164 15.4578 27.6718 16.7074 27.4469C20.6758 26.7337 24.6885 25.7852 28.1852 24.9667C30.43 24.4415 30.0964 22.062 27.829 22.1305Z"
                      fill="#231F1F"
                    />
                  </svg>
                </div>
                <div className="absolute -bottom-2 -right-4 sm:-right-5 bg-white border-2 border-black px-2 sm:px-3 py-1 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-3 flex items-center gap-1 z-40">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="font-bold font-mono text-xs sm:text-sm">LIVE</span>
                </div>
              </div>
              <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="hidden sm:block absolute left-[80%] top-[140px] sm:top-[165px] -translate-x-[70%] w-[60px] sm:w-[70px] md:w-[80px] h-[78px] sm:h-[88px] md:h-[98px] rotate-[-5deg] z-10 pointer-events-none"
              />
               <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="block sm:hidden absolute left-[95%] top-[140px] sm:top-[165px] -translate-x-[70%] w-[40px] sm:w-[70px] md:w-[80px] h-[58px] sm:h-[88px] md:h-[98px] rotate-[-5deg] z-10 pointer-events-none"
              />
              {/* --- BOTTOM LEFT PROFILE (Orange) --- */}
              <div
                className="absolute bottom-6 left-2 sm:left-4 md:left-24 w-28 sm:w-32 md:w-36 z-20"
                style={{ height: "auto" }}
              >
                {/* Orange Background Shape WITH IMAGE */}
                <div
                  className="absolute -inset-3 bg-cover bg-no-repeat rotate-[-6deg] bg-orange-400 rounded-sm shadow-sm z-0"
                  style={{
                    backgroundImage: `url(${orangeShapeBg})`,
                    height: "calc(100% + 1.5rem)", // Match the -inset-3 (1.5rem) top and bottom
                  }}
                ></div>

                {/* Image Container */}
                <div
                  className="relative z-10 rotate-3"
                  style={{ height: "120px" }}
                >
                  <img
                    src="/src/images/Group.png"
                    alt="Member 1"
                    className="w-full h-auto object-cover"
                    style={{ minHeight: "120px sm:140px md:160px" }} // Responsive minimum height
                  />
                </div>

                {/* Thumbs Up Icon */}
                <div className="absolute z-40 -top-4 sm:-top-6 text-green-500 -left-3 sm:-left-4 w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -rotate-12">
                  <ThumbsUp className="text-green-500 w-10 sm:w-12 h-10 sm:h-12" />
                </div>
              </div>

              <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="hidden sm:block absolute left-[60%] bottom-[1px] -translate-x-[70%] w-[50px] sm:w-[60px] h-[80px] sm:h-[100px] rotate-[115deg] z-10 pointer-events-none"
              />
              <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="block sm:hidden absolute left-[55%] bottom-[1px] -translate-x-[70%] w-[50px] sm:w-[60px] h-[60px] sm:h-[100px] rotate-[115deg] z-10 pointer-events-none"
              />
              <svg
                width="23"
                height="22"
                viewBox="0 0 23 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden sm:block absolute left-[15%] bottom-[130px] w-5 sm:w-6"
              >
                <path
                  d="M8.3134 0.102978C8.71721 -0.151729 9.41823 0.0401534 9.86457 0.970835C10.4247 2.1382 11.2553 3.19161 11.9943 4.27814C13.093 5.94372 14.5821 7.03609 16.6232 7.39989C18.5023 8.15086 20.6448 6.01385 22.0612 7.38138C22.3262 7.81921 22.1489 8.39924 21.5186 8.5171C17.0331 9.36353 15.2995 14.8736 16.1697 19.8031C16.2691 20.35 16.7041 20.9549 16.0569 21.3022C15.4041 21.6523 14.8645 21.2963 14.6103 20.6184C13.8611 19.2148 13.1355 17.7835 12.2797 16.4379C9.54019 12.5988 4.75654 15.1882 1.08847 15.4828C-2.27418 14.6598 3.13158 12.3031 4.17901 11.7353C6.06275 10.9614 7.28032 9.6421 8.00133 7.93219C8.88683 5.83268 9.47409 3.66889 8.338 1.42814C8.16121 1.07895 7.9096 0.357686 8.3134 0.102978ZM13.5849 14.3968C14.3177 12.0888 15.1263 10.7194 16.3234 8.90378C14.0635 8.83755 12.311 8.12164 10.8167 6.12538C10.397 9.20914 9.29729 10.4866 6.89137 12.4039C9.3798 12.4375 11.5813 13.0351 13.5849 14.3968Z"
                  fill="black"
                />
              </svg>
              <div className="hidden sm:block absolute left-[65%] bottom-[70px] -translate-x-[70%]">
                <svg
                  width="23"
                  height="22"
                  viewBox="0 0 23 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 sm:w-6"
                >
                  <path
                    d="M8.3134 0.102978C8.71721 -0.151729 9.41823 0.0401534 9.86457 0.970835C10.4247 2.1382 11.2553 3.19161 11.9943 4.27814C13.093 5.94372 14.5821 7.03609 16.6232 7.39989C18.5023 8.15086 20.6448 6.01385 22.0612 7.38138C22.3262 7.81921 22.1489 8.39924 21.5186 8.5171C17.0331 9.36353 15.2995 14.8736 16.1697 19.8031C16.2691 20.35 16.7041 20.9549 16.0569 21.3022C15.4041 21.6523 14.8645 21.2963 14.6103 20.6184C13.8611 19.2148 13.1355 17.7835 12.2797 16.4379C9.54019 12.5988 4.75654 15.1882 1.08847 15.4828C-2.27418 14.6598 3.13158 12.3031 4.17901 11.7353C6.06275 10.9614 7.28032 9.6421 8.00133 7.93219C8.88683 5.83268 9.47409 3.66889 8.338 1.42814C8.16121 1.07895 7.9096 0.357686 8.3134 0.102978ZM13.5849 14.3968C14.3177 12.0888 15.1263 10.7194 16.3234 8.90378C14.0635 8.83755 12.311 8.12164 10.8167 6.12538C10.397 9.20914 9.29729 10.4866 6.89137 12.4039C9.3798 12.4375 11.5813 13.0351 13.5849 14.3968Z"
                    fill="black"
                  />
                </svg>
              </div>

              {/* --- BOTTOM RIGHT PROFILE (Yellow) --- */}
              <div className="absolute -bottom-1 right-0 sm:right-[-1px] md:right-[-1px] w-32 sm:w-40 md:w-44 z-20">
                {/* Yellow Background Shape */}
                <div className="absolute -top-4 -right-2 w-full h-full bg-yellow-400 rotate-6 rounded-sm shadow-sm z-0" />

                {/* Image Container */}
                <div className="relative p-1 shadow-lg z-10 -rotate-2 rounded-sm overflow-hidden">
                  {/* REPLACE THE SRC BELOW WITH YOUR IMAGE */}
                  <img
                    src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Member 2"
                    className="w-full h-28 sm:h-32 md:h-36 object-cover"
                  />
                </div>

                {/* Wink Face Icon */}
                <div className="absolute -top-3 sm:-top-4 z-40 -right-4 sm:-right-6 bg-blue-500 text-white w-10 sm:w-12 md:w-14 h-10 sm:h-12 md:h-14 flex items-center justify-center rounded-full border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-12">
                  <span className="text-xl sm:text-2xl font-bold">😉</span>
                </div>
              </div>
              <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="hidden sm:block absolute right-[35%] scale-x-[-1] top-[140px] sm:top-[165px] -translate-x-[70%] w-[60px] sm:w-[70px] h-[78px] sm:h-[98px] rotate-[175deg] z-10 pointer-events-none"
              />
                            <img
                src="/src/images/arrow.png"
                alt="first arrow"
                className="block sm:hidden absolute right-[35%] scale-x-[-1] top-[140px] sm:top-[165px] -translate-x-[70%] w-[60px] sm:w-[70px] h-[78px] sm:h-[98px] rotate-[175deg] z-10 pointer-events-none"
              />

              {/* --- DECORATIONS (Sparkles/Circles) --- */}
              <div className="hidden sm:block absolute top-20 right-20 w-3 h-3 border-2 border-black rounded-full" />
              <div className="hidden sm:block absolute bottom-40 -left-[3%] w-4 h-4 bg-white border-2 border-black rounded-full" />
              <div className="hidden sm:block absolute top-1/2 left-40 text-2xl rotate-12 z-20">
                ✨
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;