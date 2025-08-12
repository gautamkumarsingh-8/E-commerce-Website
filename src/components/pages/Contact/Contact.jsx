import React from 'react';

const Contact = () => {
  return (
    <div className=" max-w-[1240px] mx-auto  flex flex-wrap justify-center items-center h-auto p-5 sm:pt-[9%] md:pt-[5%] lg:pt-[5%] pt-[15%] ">
      
      {/* Left Form Section */}
      <div className="w-full md:w-2/5 p-4">
        <h2 className="text-2xl md:text-5xl font-bold mb-5 text-pink-500">GET IN TOUCH!</h2>
        <form className="space-y-4">
          <div>
            <input type="text" id="fullName" name="fullName" placeholder="Full Name" className="mt-1 p-4 w-full border rounded-md" />
          </div>
          <div>
            <input type="email" id="email" name="email" placeholder="Email" className="mt-1 p-4 w-full border rounded-md" />
          </div>
          <div>
            <textarea id="message" name="message" placeholder="Message" className="mt-1 p-4 w-full border rounded-md" rows="4"></textarea>
          </div>
          <button type="submit" className="px-8 py-4 rounded-lg bg-pink-600 font-medium text-white hover:bg-pink-400">Submit</button>
        </form>
      </div>

      {/* Right Map Section */}
      <div className="w-full md:w-1/2 p-4 flex justify-center">
        <div className="rounded-3xl overflow-hidden w-full h-64 sm:h-80 md:h-[20rem] lg:h-[25rem]">
          <iframe
            className="w-full h-full"
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2104.0033940798735!2d83.97380157220857!3d25.57732671620514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399275a85342d83d%3A0xf023ba00379cec49!2sSiyaram&#39;s%20Shop%20-%20Buxar!5e1!3m2!1sen!2sin!4v1754845981384!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;

