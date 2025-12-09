import React, { useState } from "react";
// import { Link } from "react-router-dom"; // Not used in this snippet

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const handleClick = () => {
    window.location.href = "https://www.cumma.in";
  };

  return (
    // CHANGED: Increased z-index from z-30 to z-50 so it stays above all other sections
    <nav className="w-full left-0 z-50 bg-white absolute top-0">
      <div className="mx-auto max-w-7xl px-6 py-4 relative">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
             <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
              {/* Ensure this path is correct in your project */}
              <img src="/src/images/logo.svg" alt="Logo" className="h-8 w-36 object-contain" />
            </a>
          </div>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-gray-800 hover:text-green-600">Home</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-gray-800 hover:text-green-600">About Us</a></li>
            <li><a href="#join" onClick={(e) => { e.preventDefault(); scrollToSection('join'); }} className="text-gray-800 hover:text-green-600">Who can Join Us?</a></li>
            <li><a href="#why" onClick={(e) => { e.preventDefault(); scrollToSection('why'); }} className="text-gray-800 hover:text-green-600">Why with Us?</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="text-gray-800 hover:text-green-600">Contact Us</a></li>
          </ul>

          {/* Desktop CTA */}
          <button className="hidden rounded-md bg-green-500 px-6 py-2.5 text-sm font-semibold text-white lg:inline-block cursor-pointer hover:bg-green-600 transition-colors"
          onClick={handleClick}>
            Fund Our Initiatives
          </button>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center rounded-md p-2 lg:hidden text-gray-900 hover:bg-gray-100"
          >
            <span className="sr-only">Open menu</span>
            <div className="h-5 w-5 space-y-1.5">
              <span className={`block h-0.5 w-full bg-current transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 w-full bg-current transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-full bg-current transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {/* CHANGED: Added 'absolute', 'left-0', 'w-full' and 'top-full'. 
            This makes it float perfectly below the header bar without pushing content down or being transparent. */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden px-6 py-6 flex flex-col gap-4 z-50">
            <ul className="flex flex-col gap-4 text-sm font-medium">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-gray-800 hover:text-green-600 block py-2">Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-gray-800 hover:text-green-600 block py-2">About Us</a></li>
              <li><a href="#join" onClick={(e) => { e.preventDefault(); scrollToSection('join'); }} className="text-gray-800 hover:text-green-600 block py-2">Who can Join Us?</a></li>
              <li><a href="#why" onClick={(e) => { e.preventDefault(); scrollToSection('why'); }} className="text-gray-800 hover:text-green-600 block py-2">Why with Us?</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="text-gray-800 hover:text-green-600 block py-2">Contact Us</a></li>
            </ul>
            <button className="mt-2 w-full rounded-md bg-green-500 px-6 py-3 text-sm font-semibold text-white hover:bg-green-600"
            onClick={handleClick}>
              Fund Our Initiatives
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;