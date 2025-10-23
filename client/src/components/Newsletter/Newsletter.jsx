import React from "react";

const Newsletter = () => {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 pt-20 pb-20">
      <div className="bg-slate-800 text-slate-100 rounded-2xl px-6 py-12 md:py-16 max-w-5xl mx-auto text-center shadow-lg">
        {/* Heading & Description */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold font-serif playfair">Stay Inspired</h2>
          <p className="mt-3 text-sm md:text-base text-slate-300 outfit">
            Subscribe to our newsletter and be the first to explore exclusive offers,
            travel inspiration, and the latest updates from Stop.
          </p>
        </div>

        {/* Email Input & Button */}
        <form className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl mx-auto outfit">
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full px-4 py-3 rounded-md bg-slate-700 border border-slate-600 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 transition"
            required
          />
          <button
            type="submit"
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 cursor-pointer text-slate-900 font-medium px-6 py-3 rounded-md transition active:scale-95"
          >
            Subscribe
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-4-4 4 4-4 4" />
            </svg>
          </button>
        </form>

        {/* Disclaimer */}
        <p className="mt-6 text-xs text-slate-400 outfit">
          By subscribing, you agree to our{" "}
          <span className="underline cursor-pointer hover:text-slate-100">Privacy Policy</span> and
          consent to receive updates from Stop.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
