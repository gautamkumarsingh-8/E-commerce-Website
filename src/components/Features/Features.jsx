import React from "react";
import { FaShippingFast, FaShoppingCart, FaTruck, FaCreditCard } from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaShippingFast size={50} />,
      text: "FREE SHIPPING",
    },
    {
      icon: <FaShoppingCart size={50} />,
      text: "AUTHENTIC PRODUCTS",
    },
    {
      icon: <FaTruck size={50} />,
      text: "EASY RETURN",
    },
    {
      icon: <FaCreditCard size={50} />,
      text: "SECURE PAYMENT",
    },
  ];

  return (
    <section className="py-10 bg-white sm:px-20 p-10">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-red-500 text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium flex flex-col justify-center items-center p-6 rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
          >
            {item.icon}
            <p className="mt-4 font-bold text-lg text-center">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
