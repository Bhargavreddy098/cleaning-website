import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaPinterestP, FaYoutube } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from "react-icons/hi";

const Footer = () => (
  <footer className="bg-[#1e2b39] text-white py-10">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
      {/* Brand Info */}
      <div>
        <div className="flex items-center mb-4">
          {/* <span className="text-blue-400 mr-2">🏠</span> */}
          <h2 className="text-xl font-bold">Home Lengo</h2>        
        </div>
        <p className="text-sm text-gray-400 mb-4">
          Specializes in providing high-class tours for those in need. Contact Us
        </p>
        <p className="text-sm text-gray-400 flex items-center mb-2">
          <HiOutlineLocationMarker className="mr-2" /> KPHB 500071, INDIA
        </p>
        <p className="text-sm text-gray-400 flex items-center mb-2">
          <HiOutlinePhone className="mr-2" /> +91 8328632931
        </p>
        <p className="text-sm text-gray-400 flex items-center">
          <HiOutlineMail className="mr-2" /> bhargav@gmail.com
        </p>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-4">Categories</h3>
        <ul className="space-y-2 text-gray-400">
          <li>Pricing Plans</li>
          <li>Our Services</li>
          <li>About Us</li>
          <li>Contact Us</li>
        </ul>
      </div>

      {/* Our Company */}
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-4">Our Company</h3>
        <ul className="space-y-2 text-gray-400">
          <li>Property For Sale</li>
          <li>Property For Rent</li>
          <li>Property For Buy</li>
          <li>Our Agents</li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h3 className="text-lg font-semibold text-gray-300 mb-4">Newsletter</h3>
        <p className="text-sm text-gray-400 mb-4">
          Your Weekly/Monthly Dose of Knowledge and Inspiration
        </p>
        <input
          type="email"
          placeholder="Your email address"
          className="w-full p-2 bg-gray-800 text-white border border-gray-700 rounded mb-2"
        />
        <button className="w-full bg-blue-600 text-white p-2 rounded">➜</button>
      </div>
    </div>

    {/* Social Media and Bottom Bar */}
    <div className="max-w-7xl mx-auto px-6 mt-10 flex justify-between items-center flex-wrap">
      <div className="flex space-x-4 mb-4">
        <a href="#"><FaFacebookF className="text-white hover:text-blue-400" /></a>
        <a href="#"><FaInstagram className="text-white hover:text-pink-400" /></a>
        <a href="#"><FaLinkedinIn className="text-white hover:text-blue-600" /></a>
        {/* <a href="#"><FaTwitter className="text-white hover:text-blue-400" /></a> */}
        <a href="#"><FaPinterestP className="text-white hover:text-red-400" /></a>
        <a href="#"><FaYoutube className="text-white hover:text-red-600" /></a>
      </div>
      <p className="text-xs text-gray-500">© 2024 HomeLengo. All Rights Reserved.</p>
      <div className="text-xs text-gray-500 space-x-2">
        <a href="#" className="underline">Terms Of Services</a>
        <a href="#" className="underline">Privacy Policy</a>
        <a href="#" className="underline">Cookie Policy</a>
      </div>
    </div>  
  </footer>
);

export default Footer;