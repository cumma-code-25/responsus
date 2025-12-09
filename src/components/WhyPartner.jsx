import React from "react";
import { ShieldCheck } from "lucide-react";

const WhyPartnerSection = () => {
  return (
    <section className="bg-white relative min-h-screen mx-auto w-full md:w-[1520px] overflow-hidden py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-start justify-around mb-8 sm:mb-10 md:mb-12 gap-4 sm:gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black text-center md:text-left leading-tight">
            Why Partner With <br />
            <span className="text-green-500">Responsus?</span>
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-xs mx-auto md:mx-0 text-center md:text-left leading-relaxed mt-2 md:mt-0">
            Always Empower <br />
            Whenever It's Possible.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center relative">
            <div className="block md:hidden relative w-full h-full min-h-[300px] sm:min-h-[400px] flex items-center justify-center lg:pl-8">
            {/* The Green Accent Background Shape */}
            <div className="absolute right-0 top-[6%] -translate-y-1/2 w-[80%] h-[90%] bg-green-500 rounded-tr-[60px] sm:rounded-tr-[80px] rounded-bl-[60px] sm:rounded-bl-[80px] rounded-tl-2xl sm:rounded-tl-3xl rounded-br-2xl sm:rounded-br-3xl transform translate-x-4 sm:translate-x-6 translate-y-4"></div>

            {/* The Image */}
            <div
              className="relative w-full h-full overflow-hidden rounded-tr-[60px] sm:rounded-tr-[80px] rounded-bl-[60px] sm:rounded-bl-[80px] rounded-tl-2xl sm:rounded-tl-3xl rounded-br-2xl sm:rounded-br-3xl shadow-lg z-10 bg-gray-200"
              style={{
                borderRadius:
                  window.innerWidth < 640
                    ? "160px 30px 100px 30px"
                    : "220px 40px 140px 40px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                alt="Team collaborating at a table"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {/* Left Column: Feature List */}
          {/* Note: relative positioning allows us to anchor the decorative lines */}
          <div className="bg-green-50 rounded-2xl p-6 sm:p-8 md:p-12 relative h-full flex flex-col justify-center">
            
            <ul className="space-y-5 sm:space-y-6 md:space-y-8">
              <ListItem>
                Registered not-for-profit organisation with{" "}
                <span className="font-semibold text-gray-900">12A & 80G</span>{" "}
                certification
              </ListItem>

              <ListItem>
                Proven ecosystem expertise with{" "}
                <span className="font-semibold text-gray-900">
                  transparent impact tracking
                </span>
              </ListItem>

              <ListItem>
                <span className="font-semibold text-gray-900">Flexible</span>{" "}
                collaboration models{" "}
                <span className="font-semibold text-gray-900">customized</span>{" "}
                to your{" "}
                <span className="font-semibold text-gray-900">
                  philanthropic goals
                </span>
              </ListItem>

              <ListItem>
                Amplify your social responsibility by{" "}
                <span className="font-semibold text-gray-900">
                  empowering multipliers
                </span>{" "}
                in the startup ecosystem
              </ListItem>
            </ul>

            {/* Decorative Connecting Lines (Desktop Only) */}
            {/* These are positioned absolutely to the right of the green box to bridge the gap to the image */}
            <div className="hidden lg:flex flex-col gap-3 absolute -right-16 top-1/2 transform -translate-y-1/2 z-10">
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
              <div className="w-8 h-0.5 bg-green-500 transform rotate-45 origin-left"></div>
            </div>
          </div>

          {/* Right Column: Image Composition */}
          <div className="hidden md:block relative w-full h-full min-h-[300px] sm:min-h-[400px] flex items-center justify-center lg:pl-8">
            {/* The Green Accent Background Shape */}
            <div className="absolute right-0 top-[6%] -translate-y-1/2 w-[80%] h-[90%] bg-green-500 rounded-tr-[60px] sm:rounded-tr-[80px] rounded-bl-[60px] sm:rounded-bl-[80px] rounded-tl-2xl sm:rounded-tl-3xl rounded-br-2xl sm:rounded-br-3xl transform translate-x-4 sm:translate-x-6 translate-y-4"></div>

            {/* The Image */}
            <div
              className="relative w-full h-full overflow-hidden rounded-tr-[60px] sm:rounded-tr-[80px] rounded-bl-[60px] sm:rounded-bl-[80px] rounded-tl-2xl sm:rounded-tl-3xl rounded-br-2xl sm:rounded-br-3xl shadow-lg z-10 bg-gray-200"
              style={{
                borderRadius:
                  window.innerWidth < 640
                    ? "160px 30px 100px 30px"
                    : "220px 40px 140px 40px",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                alt="Team collaborating at a table"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Component for List Items
const ListItem = ({ children }) => (
  <li className="flex items-start gap-3 sm:gap-4">
    <div className="mt-0.5 sm:mt-1 flex-shrink-0">
      {/* Custom Shield Check Icon to match the style */}
      <div className="text-green-500">
        <ShieldCheck size={24} className="sm:w-7 sm:h-7" strokeWidth={1.5} />
      </div>
    </div>
    <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-snug">
      {children}
    </p>
  </li>
);

export default WhyPartnerSection;
