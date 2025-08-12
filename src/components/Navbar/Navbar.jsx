import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { LuLogIn } from "react-icons/lu";
import Logo from "../../assets/logo.png";
import { IoIosMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [Open, setOpen] = useState(false);

  const handleLinkClick = () => {
    setOpen(false); // Menu close
  };

  const cartCount = useSelector((state) =>
    state.cart.cartItems.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="w-full fixed top-0 left-0 z-50 sm:px-20 px-2 py-4 bg-white shadow-2xl">
      <nav className="max-w-[1240px] mx-auto flex justify-between items-center relative">
        {/* Logo */}
        <div className="md:text-3xl sm:text-2xl text-2xl font-bold flex items-center gap-2">
          <img
            src={Logo}
            className="md:max-w-[30px] sm:max-w-[40px] max-w-[35px] object-cover"
            alt="Logo"
          />
          <Link to="/" onClick={handleLinkClick}>
            <h1>
              <span className="text-pink-500">ES</span>BAZAR
            </h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="sm:flex hidden items-center gap-6 text-xl font-semibold">
          <li className="text-red-500 hover:text-red-400">
            <Link to="/" onClick={handleLinkClick}>Home</Link>
          </li>
          <li className="hover:text-red-500">
            <Link to="/allproduct" onClick={handleLinkClick}>All Product</Link>
          </li>
          <li className="hover:text-red-500">
            <Link to="/about" onClick={handleLinkClick}>About</Link>
          </li>
          <li className="hover:text-red-500">
            <Link to="/contact" onClick={handleLinkClick}>Contact</Link>
          </li>
        </ul>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden text-center flex flex-col items-center gap-6 fixed top-[70px] left-0 w-full bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 text-white text-2xl font-medium shadow-2xl h-full transition-all duration-300 ${
            Open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <li className="py-8">
            <Link to="/" onClick={handleLinkClick}>Home</Link>
          </li>
          <li className="py-8">
            <Link to="/allproduct" onClick={handleLinkClick}>All Product</Link>
          </li>
          <li className="py-8">
            <Link to="/about" onClick={handleLinkClick}>About</Link>
          </li>
          <li className="py-8">
            <Link to="/contact" onClick={handleLinkClick}>Contact</Link>
          </li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Login (Desktop only) */}
          <div className="hidden sm:flex items-center gap-2 text-lg text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 px-4 py-2 rounded-lg">
            <LuLogIn />
            <Link to="/login">Login</Link>
          </div>

          {/* Cart Icon (Always visible) */}
          <div className="relative">
            <Link to="/cart" onClick={handleLinkClick}>
              <FaCartShopping className="text-3xl sm:text-4xl" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden text-4xl">
            {Open ? (
              <IoCloseSharp onClick={() => setOpen(false)} />
            ) : (
              <IoIosMenu onClick={() => setOpen(true)} />
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

