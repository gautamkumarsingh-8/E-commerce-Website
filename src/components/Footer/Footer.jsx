import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import Logo from "../../assets/logo.png";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
  <footer className="bg-gradient-to-b from-pink-100 to-white text-black sm:px-20 px-4">
  <div className="max-w-[1240px] mx-auto py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
    
    {/* Brand Section */}
    <div className="flex flex-col items-center md:items-start">
      <div className="flex justify-center md:justify-start items-center gap-2">
        <img
          src={Logo}
          className="w-[35px] sm:w-[40px] md:w-[30px] object-cover"
          alt="ESBAZAR Logo"
        />
          <Link to="/">
        <h1 className="text-2xl sm:text-2xl md:text-3xl font-bold">
          <span className="text-pink-500">ES</span>BAZAR
        </h1>
        </Link>
      </div>
      <p className="mt-4 text-gray-400 max-w-xs">
        Your one-stop shop for authentic products, fast delivery, and the best deals.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2">
        <li><Link href="/" className="hover:text-red-500 transition">Home</Link></li>
        <li><Link href="/shop" className="hover:text-red-500 transition">All Product</Link></li>
        <li><Link href="/about" className="hover:text-red-500 transition">About Us</Link></li>
        <li><Link href="/contact" className="hover:text-red-500 transition">Contact</Link></li>
      </ul>
    </div>

    {/* Customer Service */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
      <ul className="space-y-2">
        <li><Link href="/faq" className="hover:text-red-500 transition">FAQ</Link></li>
        <li><Link href="/returns" className="hover:text-red-500 transition">Returns</Link></li>
        <li><Link href="/shipping" className="hover:text-red-500 transition">Shipping Info</Link></li>
        <li><Link href="/privacy" className="hover:text-red-500 transition">Privacy Policy</Link></li>
      </ul>
    </div>

    {/* Social Links */}
    <div className="flex flex-col items-center md:items-start">
      <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
      <div className="flex space-x-4">
        <Link  className="text-blue-500 text-2xl"><FaFacebook /></Link>
        <Link  className="text-pink-500 text-2xl"><FaInstagram /></Link>
        <Link  className="text-blue-400 text-2xl"><FaTwitter /></Link>
        <Link  className="text-blue-500 text-2xl"><FaLinkedin /></Link>
      </div>
    </div>
  </div>

  {/* Bottom */}
  <div className="border-t border-gray-700 text-center py-4 text-gray-400 text-sm">
    © {new Date().getFullYear()} ESBAZAR. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;

