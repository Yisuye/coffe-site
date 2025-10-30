import React, { useState, useEffect } from 'react';

// --- SVG Icons (for the hamburger menu) ---

// Hamburger Menu Icon
const MenuIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

// Close (X) Icon
const CloseIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);


// --- Your Updated Header Component ---

function Header() {
  const [active, setActive] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showOrderToast, setShowOrderToast] = useState(false);

  // This is the new order handler
  let handleOrderClick = () => {
    // Don't use alert()! It blocks the UI.
    // Let's show a nice toast message instead.
    setShowOrderToast(true);
    
    // Hide the toast after 3 seconds
    setTimeout(() => {
      setShowOrderToast(false);
    }, 3000);
  };

  // Handle link clicks in mobile menu
  const handleMobileLinkClick = (section) => {
    setActive(section);
    setIsMobileMenuOpen(false); // Close menu on navigation
  };

  return (
    // Use <nav> for semantics, and add shadow for depth
    <nav className='bg-neutral-100 shadow-md sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Main header bar */}
        <div className='flex justify-between items-center h-16'>
          
          {/* Logo/Brand */}
          <div className='flex-shrink-0 flex items-center'>
            <h1 className='text-4xl cursor-default'>
              <span className="font-serif italic text-amber-900">coffe</span>
            </h1>
          </div>

          {/* Desktop Navigation Links */}
          <div className='hidden md:flex md:items-center md:space-x-8'>
            <ul className='flex space-x-8'>
              <li>
                <a 
                  href="#" 
                  onClick={() => setActive("home")} 
                  className={`font-medium ${active === "home" ? 'text-[#be7f79] underline' : 'text-gray-700'} hover:text-[#be7f79] decoration-2 underline-offset-4`}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={() => setActive("menu")} 
                  className={`font-medium ${active === "menu" ? 'text-[#be7f79] underline' : 'text-gray-700'} hover:text-[#be7f79] decoration-2 underline-offset-4`}
                >
                  Menu
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={() => setActive("location")} 
                  className={`font-medium ${active === "location" ? 'text-[#be7f79] underline' : 'text-gray-700'} hover:text-[#be7f79] decoration-2 underline-offset-4`}
                >
                  Location
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  onClick={() => setActive("contacts")} 
                  className={`font-medium ${active === "contacts" ? 'text-[#be7f79] underline' : 'text-gray-700'} hover:text-[#be7f79] decoration-2 underline-offset-4`}
                >
                  Contacts
                </a>
              </li>
            </ul>
          </div>
          {/* Desktop Order Button & Mobile Menu Button */}
          <div className='flex items-center'>
            {/* Desktop Order Button */}
            <button
              onClick={handleOrderClick}
              className='hidden md:block bg-[#be7f79] text-white rounded-3xl px-5 py-2 text-sm font-medium hover:shadow-lg hover:scale-105 transform transition-all duration-200'
            >
              Order now
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-200 focus:outline-none'
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <CloseIcon className="block h-6 w-6" />
              ) : (
                <MenuIcon className="block h-6 w-6" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu
        This slides down from the top.
      */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-screen shadow-lg' : 'max-h-0'} overflow-hidden`} 
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a
            href="#"
            onClick={() => handleMobileLinkClick("home")}
            className={`block px-3 py-2 rounded-md text-base font-medium ${active === "home" ? 'bg-[#be7f79] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
          >
            Home
          </a>
          <a
            href="#"
            onClick={() => handleMobileLinkClick("menu")}
            className={`block px-3 py-2 rounded-md text-base font-medium ${active === "menu" ? 'bg-[#be7f79] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
          >
            Menu
          </a>
          <a
            href="#"
            onClick={() => handleMobileLinkClick("location")}
            className={`block px-3 py-2 rounded-md text-base font-medium ${active === "location" ? 'bg-[#be7f79] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
          >
            Location
          </a>
          <a
            href="#"
            onClick={() => handleMobileLinkClick("contacts")}
            className={`block px-3 py-2 rounded-md text-base font-medium ${active === "contacts" ? 'bg-[#be7f79] text-white' : 'text-gray-700 hover:bg-gray-200'}`}
          >
            Contacts
          </a>
        </div>
        {/* "Order Now" button for mobile menu */}
        <div className="px-4 pb-4">
          <button
            onClick={handleOrderClick}
            className='w-full bg-[#be7f79] text-white rounded-3xl px-5 py-2 text-sm font-medium hover:shadow-lg hover:scale-105 transform transition-all duration-200'
          >
            Order now
          </button>
        </div>
      </div>

      {/* Order Toast Notification
        This appears at the bottom center of the screen.
      */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 transition-all duration-300 ease-in-out ${
          showOrderToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        } z-50`}
      >
        {showOrderToast && (
          <div className="bg-green-600 text-white px-4 py-2 rounded-full shadow-lg">
            Ordered successfully!
          </div>
        )}
      </div>
    </nav>
  );
}


export default Header