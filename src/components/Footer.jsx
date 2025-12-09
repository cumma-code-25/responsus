import React from 'react';
import { SquareActivity } from 'lucide-react'; 

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { text: "Home", id: "home" },
    { text: "About Us", id: "about" },
    { text: "Who can join Us?", id: "join" },
    { text: "Why with Us?", id: "why" },
    { text: "Initiatives", id: "initiatives" },
    { text: "Contact Us", id: "contact" }
  ];

  return (
    // CHANGED: Replaced fixed w-[1520px] with w-full max-w-[1520px].
    // This keeps it exactly 1520px on desktop, but fits the screen on mobile.
    <footer className="bg-white relative mx-auto w-full md:w-[1520px] overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* --- SECTION 1: Logo & Description --- */}
        <div className="flex flex-col items-center text-center mb-12">
          
          {/* Logo Construction */}
          <div className="flex items-center gap-2 mb-6">
            <img src="/logo.svg" alt="Logo" className="h-8 w-36 object-contain" />
          </div>

          {/* Description Text */}
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            Responsus Innovation Foundation is a Section-8 <br className="hidden md:block" />
            not-for-profit organisation with the vision of strengthening India’s startup ecosystem by
            equipping enablers.
          </p>
        </div>

        {/* --- SECTION 2: Navigation Links --- */}
        {/* flex-wrap ensures links drop to next line on small mobiles without breaking layout */}
        <nav className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 mb-16">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              className="text-gray-800 hover:text-green-600 transition-colors text-base font-medium"
            >
              {link.text}
            </a>
          ))}
        </nav>

        {/* --- SECTION 3: Copyright & Legal --- */}
        {/* flex-col stacks them on mobile, md:flex-row puts them side-by-side on desktop */}
        <div className="border-t border-gray-100 pb-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p className="mb-4 md:mb-0">&copy; 2024 rcsponsus. All rights reserved.</p>
          <div className="flex gap-6">
             <a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-green-600 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;