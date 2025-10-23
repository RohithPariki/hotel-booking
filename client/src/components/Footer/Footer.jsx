import React from "react";

const Footer = () => {
  return (
    <div className="pt-10">
      <div className="text-slate-300 pt-8 px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="flex flex-wrap justify-between gap-12 md:gap-6">
          <div className="max-w-80">
            <img
              src="/favicon.svg"
              alt="logo"
              className="mb-4 h-8 md:h-9"
            />
            <p className="text-xl outfit font-bold">
             Stop
            </p>
          </div>

          <div>
            <p className="text-lg text-slate-100 playfair">COMPANY</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm outfit">
              <li>
                <a href="#" className="hover:text-slate-100">About</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Careers</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Press</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Blog</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Partners</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-lg text-slate-100 playfair">SUPPORT</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm outfit">
              <li>
                <a href="#" className="hover:text-slate-100">Help Center</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Safety Information</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Cancellation Options</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-100">Accessibility</a>
              </li>
            </ul>
          </div>

          <div className="max-w-80">
            <p className="text-lg text-slate-100 playfair">STAY UPDATED</p>
            <p className="mt-3 text-sm outfit">
              Subscribe to our newsletter for inspiration and special offers.
            </p>
            <div className="flex items-center mt-4 outfit">
              <input
                type="text"
                className="bg-slate-700 text-slate-100 rounded-l border border-slate-600 h-9 px-3 outline-none placeholder-slate-400"
                placeholder="Your email"
              />
              <button className="flex items-center justify-center bg-slate-100 h-9 w-9 aspect-square rounded-r">
                {/* Arrow icon */}
                <svg
                  className="w-4 h-4 text-slate-900"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <hr className="border-slate-600 mt-8" />
        <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5 outfit">
          <p>© {new Date().getFullYear()} Stop. All rights reserved.</p>
          <ul className="flex items-center gap-4">
            <li>
              <a href="#" className="hover:text-slate-100">Privacy</a>
            </li>
            <li>
              <a href="#" className="hover:text-slate-100">Terms</a>
            </li>
            <li>
              <a href="#" className="hover:text-slate-100">Sitemap</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
