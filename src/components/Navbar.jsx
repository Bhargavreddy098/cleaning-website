import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';
import logo from '../assets/logo@2x.png';

const navLinks = [
  { label: 'Home', path: '/home' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'Price', path: '/price' },
  { label: 'FAQs', path: '/FAQs' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // const [showDropdown, setShowDropdown] = useState(false);
  // const [dropdownTimeout, setDropdownTimeout] = useState(null);
  // const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  // const location = useLocation();

  // const handleMouseEnter = () => {
  //   clearTimeout(dropdownTimeout);
  //   setShowDropdown(true);
  // };

  // const handleMouseLeave = () => {
  //   setDropdownTimeout(setTimeout(() => setShowDropdown(false), 200));
  // };

  return (
    <nav className="bg-white shadow px-6 md:px-40 py-3 relative z-50">
      <div className="flex items-center justify-between">
        <img src={logo} alt="logo" className="w-32 h-auto" />

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 justify-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${isActive ? 'text-blue-700 font-medium' : 'text-gray-700 hover:text-blue-700'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex space-x-4">
          <NavLink
            // to="/signin"
            className="px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100 transition"
          >
            Sign In
          </NavLink>
          <NavLink
            // to="/submit-property"
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
          >
            Submit Property
          </NavLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          ☰
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="mt-3 flex flex-col space-y-3 md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `${isActive ? 'text-blue-700 font-medium' : 'text-gray-700 hover:text-blue-700'}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Mobile Buttons */}
          <div className="mt-4 flex flex-col gap-2">
            <NavLink
              // to="/signin"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100 transition"
            >
              Sign In
            </NavLink>
            <NavLink
              // to="/submit-property"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
            >
              Submit Property
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
