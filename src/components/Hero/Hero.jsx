import React from "react";
import HeroA from "../../assets/heroa.PNG";
const Hero = () => {
  return (
<section className="bg-gradient-to-b from-pink-100 to-white h-[screen] w-full">
  <div className="max-w-[1240px] mx-auto px-4 sm:px-30 py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
    
    {/* Left Text Section */}
    <div className="space-y-6 text-center md:text-left">
      <p className="uppercase text-gray-500 font-semibold">
        New Arrivals Only
      </p>
      <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
        new <span className="inline-block">👋</span> <br />
        collections <br /> for everyone
      </h1>
      <button className=" text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium px-6 py-3 rounded-full hover:bg-red-600 transition duration-300">
        Latest Collection →
      </button>
    </div>

    {/* Right Image Section */}
    <div className="flex justify-center items-center">
      <img
        src={HeroA}
        alt="Hero"
        className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md h-auto object-contain"
      />
    </div>
  </div>
</section>

  );
};

export default Hero;
