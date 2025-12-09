import React from "react";

const ResponsusAboutSection = () => {
  return (
    <section className="relative min-h-screen mx-auto w-full md:w-[1520px] py-8 md:py-16 overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Top Section */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-20">
            {/* Left Content */}
            <div className="block md:hidden relative">
              <div className="flex flex-col gap-8 mt-8">
                <div className="text-sm text-gray-500 uppercase tracking-wider rotate-90 writing-mode-vertical -ml-82">
                  About Us
                </div>
                <svg
                  className="w-5 h-5 text-green-600 ml-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
              <div
                className="rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  borderRadius: "400px 0px 0px 50px",
                }}
              >
                <div className="relative">
                  <img
                    src="/src/images/office.png"
                    alt="Office view"
                    className="w-full h-64 sm:h-80 md:h-full object-cover grayscale"
                  />
                  <div
                    className="absolute bottom-0 right-0 sm:right-10 md:right-20 bg-green-500 text-white p-4 sm:p-6 md:p-8 rounded-tl-3xl max-w-xs sm:max-w-sm md:max-w-md"
                    style={{
                      borderRadius: "100px 0px 0px 0px",
                    }}
                  >
                    <h3 className="text-base sm:text-xl md:text-2xl text-center leading-tight">
                      Empowering Enablers To Ignite India's First Generation
                      Entrepreneur Revolution
                    </h3>
                  </div>
                  <img
                    src="/src/images/shade.svg"
                    alt="Sidebar decoration"
                    className="absolute bottom-0 right-0 h-40 sm:h-60 md:h-80 z-0"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-2 md:gap-4">
                <div className="hidden md:flex flex-col gap-8 mt-8">
                  <div className="text-sm text-gray-500 uppercase tracking-wider rotate-90 writing-mode-vertical">
                    About Us
                  </div>
                  <svg
                    className="w-5 h-5 text-emerald-600 ml-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  {/* <div className="md:hidden text-sm text-gray-500 uppercase tracking-wider mb-4">
                    About Us
                  </div> */}
                  <h2 className="text-sm sm:text-md md:text-lg text-left mb-4">
                    <span className="text-green-500 leading-relaxed">
                      Responsus Innovation Foundation
                    </span>{" "}
                    <span className="text-gray-800">
                      is a registered Section 8 non-profit dedicated to
                      strengthening India's startup ecosystem by empowering
                      enablers incubators, accelerators, and community leaders
                      who support first generation entrepreneurs.
                    </span>
                  </h2>
                  <p className="text-gray-700 text-base md:text-lg text-left leading-relaxed">
                    We focus on creating a multiplier effect one well equipped
                    enabler can uplift nearly 25 startups at once through access
                    to workspace, mentorship, and prototyping support.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image Card */}
            <div className="hidden md:block relative">
              <div
                className="rounded-3xl overflow-hidden shadow-2xl"
                style={{
                  borderRadius: "400px 0px 0px 50px",
                }}
              >
                <div className="relative">
                  <img
                    src="/src/images/office.png"
                    alt="Office view"
                    className="w-full h-64 sm:h-80 md:h-full object-cover grayscale"
                  />
                  <div
                    className="absolute bottom-0 right-0 sm:right-10 md:right-20 bg-green-500 text-white p-4 sm:p-6 md:p-8 rounded-tl-3xl max-w-xs sm:max-w-sm md:max-w-md"
                    style={{
                      borderRadius: "100px 0px 0px 0px",
                    }}
                  >
                    <h3 className="text-base sm:text-xl md:text-2xl text-center leading-tight">
                      Empowering Enablers To Ignite India's First Generation
                      Entrepreneur Revolution
                    </h3>
                  </div>
                  <img
                    src="/src/images/shade.svg"
                    alt="Sidebar decoration"
                    className="absolute bottom-0 right-0 h-40 sm:h-60 md:h-80 z-0"
                  />
                </div>
              </div>
            </div>
            {/* Decorative Arrow */}
            <div className="hidden lg:block">
              <img
                src="/src/images/twirl.svg"
                alt=""
                className="ml-86 relative h-20 md:h-28 -rotate-[30deg]"
              />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Stats */}
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {/* Network Icon Card */}
              <div className="bg-gradient-to-br from-green-600 to-teal-700 rounded-[100px_30px_30px_30px] md:rounded-[150px_40px_40px_40px] md:rounded-[200px_50px_50px_50px] p-4 sm:p-6 shadow-lg row-span-2 relative overflow-hidden">
                <div className="absolute inset-0 w-full h-full">
                  <img
                    src="/src/images/90449.jpg"
                    alt="Network Icon"
                    className="w-full h-full object-cover mix-blend-multiply opacity-90"
                  />
                </div>
              </div>
<div className="flex flex-col">
              {/* Lives Touched */}
              <div
                className="bg-gray-900 px-4 sm:px-6 py-8 sm:py-10 md:py-14 shadow-lg flex flex-col justify-center"
                style={{
                  borderRadius: "20px 80px 20px 20px",
                }}
              >
                <div className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl">
                  9000
                </div>
                <div className="text-gray-300 font-semibold text-xs mt-1">
                  lives we touched
                </div>
              </div>

              <div className="flex gap-3 md:gap-5 mt-4 sm:mt-8 md:mt-12 col-span-2 sm:col-span-1">
                {/* Enablers */}
                <div className="bg-gray-200 rounded-[30px] sm:rounded-[40px] px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-14 shadow-lg flex flex-col justify-center flex-1">
                  <div className="text-gray-900 font-semibold text-xl sm:text-2xl md:text-3xl">
                    150+
                  </div>
                  <div className="text-gray-900 font-semibold text-xs mt-1">
                    Enablers
                  </div>
                </div>

                {/* Startups */}
                <div
                  className="bg-green-500 px-3 sm:px-4 md:px-6 py-6 sm:py-7 md:py-8 shadow-lg flex flex-col justify-center flex-1"
                  style={{
                    borderRadius: "30px 30px 80px 30px",
                  }}
                >
                  <div className="text-black font-semibold text-xl sm:text-2xl md:text-3xl">
                    1000+
                  </div>
                  <div className="text-black font-semibold text-xs mt-1">
                    Startups
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-4 md:space-y-6">
              <p className="text-gray-600 text-base sm:text-lg md:text-2xl text-justify leading-relaxed">
                Our mission is rooted in inclusivity and equal access. We design
                programs that intentionally reach{" "}
                <span className="font-semibold text-gray-800">
                  rural innovators, women, transgender individuals
                </span>
                , and{" "}
                <span className="font-semibold text-gray-800">
                  marginalised communities
                </span>{" "}
                often excluded from mainstream opportunities.
              </p>
              <p className="text-gray-600 text-base sm:text-lg md:text-2xl text-justify leading-relaxed">
                With 12A and 80G certification, we operate with transparency and
                accountability, ensuring every rupee donated drives real,
                measurable impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsusAboutSection;
