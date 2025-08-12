import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="bg-white text-gray-800 pb-4 sm:px-20 px-4 py-10">
      {/* Hero / Intro */}
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              About <span className="text-pink-500">ESBAZAR</span>
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              ESBAZAR is Link modern e‑commerce platform built to give customers Link fast,
              enjoyable shopping experience. We focus on beautiful design, reliable
              performance, and transparent customer service so you can shop with
              confidence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-indigo-50 rounded-md">
                  {/* simple icon */}
                  <svg
                    className="w-6 h-6 text-pink-500"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7h18M3 12h18M3 17h18"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Fast Delivery</h4>
                  <p className="text-sm text-gray-500">Next-day shipping on many items.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-3 bg-indigo-50 rounded-md">
                  <svg
                    className="w-6 h-6 text-pink-500"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14v7"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Secure Payments</h4>
                  <p className="text-sm text-gray-500">Trusted gateways & PCI compliant.</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link
                href="#products"
                className="inline-flex items-center justify-center rounded-md text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 px-4 py-2 text-sm font-medium shadow-sm hover:bg-indigo-700"
              >
                Browse Latest
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-md border border-gray-200 text-sm px-4 py-2 hover:bg-gray-50"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="w-full">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              {/* Responsive image - replace src with your image path */}
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"
                alt="Shop banner"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur rounded-md px-4 py-2 text-sm">
                <strong>We're trusted by thousands</strong>
                <div className="text-xs text-gray-600">Quality products & support</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats / Why choose us */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-extrabold text-pink-500">99.9%</div>
              <p className="text-sm text-gray-600">Uptime</p>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-pink-500">50k+</div>
              <p className="text-sm text-gray-600">Customers</p>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-pink-500">4.8/5</div>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Team & Values */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-6">Our Values</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h4 className="font-semibold mb-2">Customer First</h4>
            <p className="text-sm text-gray-600">We design every experience with the customer in mind.</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h4 className="font-semibold mb-2">Sustainable</h4>
            <p className="text-sm text-gray-600">Ethical sourcing and eco-friendly packaging.</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h4 className="font-semibold mb-2">Innovative</h4>
            <p className="text-sm text-gray-600">We ship new features frequently to improve experience.</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-xl font-bold">Meet the team</h3>
            <p className="text-sm text-gray-600 mb-4">A small, passionate team focused on building Link delightful shopping experience.</p>

            <div className="flex gap-4">
              {/* Team avatars - replace with your images */}
              <img src="https://i.pravatar.cc/64?img=3" alt="team" className="w-14 h-14 rounded-full" />
              <img src="https://i.pravatar.cc/64?img=5" alt="team" className="w-14 h-14 rounded-full" />
              <img src="https://i.pravatar.cc/64?img=7" alt="team" className="w-14 h-14 rounded-full" />
            </div>
          </div>

          <div>
            <div className="p-6 bg-indigo-50 rounded-lg">
              <h4 className="font-semibold">Join our newsletter</h4>
              <p className="text-sm text-gray-600 mb-3">Get exclusive discounts & updates.</p>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  className="flex-1 rounded-md border border-gray-200 px-3 py-2 text-sm"
                  placeholder="Your email"
                  aria-label="email"
                />
                <button className="rounded-md text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 font-medium px-4 py-2 text-sm">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-pink-500 text-white sm:px-20 px-4 lg:hidden">
        <div className="max-w-[1240px] max-a px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-bold ">Ready to start shopping?</h4>
            <p className="text-sm text-indigo-100">Explore thousands of products and fast delivery.</p>
          </div>
          <Link href="#products" className="inline-flex items-center rounded-md text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 px-4 py-2 font-medium">
            Shop Latest
          </Link>
        </div>
      </div>
    </section>
  );
}

