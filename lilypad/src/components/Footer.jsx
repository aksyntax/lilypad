import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaMediumM,
  FaPinterestP,
} from "react-icons/fa";
import logo from "../assets/logo.svg"; // replace with your logo

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // placeholder behaviour - replace with real submit
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  const rightCols = [
    {
      title: "Network",
      items: ["Community", "Investor", "Broker"],
    },
    {
      title: "Product",
      items: ["Invest", "Discover", "Transact", "Manage"],
    },
    {
      title: "Our Story",
      items: ["Approach", "AboutUs"],
    },
    {
      title: "Technology",
      items: ["Artificial Intelligence", "Block Chain"],
    },
    {
      title: "Highlights",
      items: [
        "Impact of COVID-19 on the food and beverage industry",
        "Commercial lending during COVID-19: navigating the impact",
      ],
    },
    {
      title: "Knowledge Center",
      items: ["Resource", "Blog"],
    },
  ];

  return (
    <footer className="w-full bg-[#151717] text-gray-100 py-12">
      <div className="max-w-[2000px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="p-10 rounded-sm">
          {/* Grid: left signup & right content */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* LEFT: Signup / CTA / socials */}
            <div className="md:w-1/2">
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-6 md:gap-8"
                aria-label="Subscribe form"
              >
                {/* ============== NEWSLETTER PILL ============== */}
                <div className="w-full">
                  <div className="relative w-full max-w-xl border rounded-2xl border-gray-300/50">
                    {/* outer pill border */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-gray-300/50 shadow-[0_8px_16px_rgba(0,0,0,0.45)] pointer-events-none" />
                    {/* input */}
                    <input
                      id="newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Your Email Here"
                      className="
                        w-full
                        bg-[#151717]
                        placeholder-gray-500
                        text-gray-100
                        rounded-2xl
                        pl-6 pr-48  /* space for button */
                        py-4
                        focus:outline-none focus:ring-0
                        relative
                      "
                      required
                    />
                    {/* button sitting inside the pill */}
                    <button
                      type="submit"
                      className="
                        absolute top-1/2 right-2
                        -translate-y-1/2
                        px-8 py-3
                        rounded-2xl
                        bg-[#202121]
                        text-sm font-semibold
                        shadow-[0_6px_14px_rgba(0,0,0,0.6)]
                        hover:bg-[#262728]
                        transition
                      "
                    >
                      Subscribe To Newsletter
                    </button>
                  </div>
                </div>
                {/* ============== END NEWSLETTER PILL ============== */}

                {/* CTA + socials */}
                <div className="flex flex-col gap-8">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      Signup and start enjoying the benefits today!
                    </h3>

                    <button
                      type="button"
                      className="mt-6 inline-flex items-center justify-center bg-[#7A4FF3] text-white font-semibold px-10 py-3.5 rounded-[22px] shadow-[0_10px_20px_rgba(0,0,0,0.45)] hover:bg-[#6b43d8] transition"
                    >
                      Sign Up To Lilypads
                    </button>
                  </div>

                  {/* icons row under the button */}
                  <div className="grid grid-cols-3 md:flex md:items-center md:gap-6 gap-6">
                    <SocialIcon Icon={FaFacebookF} />
                    <SocialIcon Icon={FaTwitter} />
                    <SocialIcon Icon={FaLinkedinIn} />
                    <SocialIcon Icon={FaYoutube} />
                    <SocialIcon Icon={FaMediumM} />
                    <SocialIcon Icon={FaPinterestP} />
                  </div>
                </div>

              </form>
            </div>

            {/* Vertical divider line on desktop */}
            <div className="hidden md:block w-px bg-gray-700/60 mx-4" />

            {/* RIGHT: Logo + multi-column links */}
            <div className="md:flex-1">
              {/* 3 cols × 3 rows on md+, 1 col stacked on mobile */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">

                {/* Row 1 - Col 1: Logo */}
                <div>
                  <img src={logo} alt="logo" className="w-28 mb-4" />
                </div>

                {/* Row 1 - Col 2: Reach Us */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-200 mb-2">Reach Us At</h4>
                  <address className="not-italic text-sm text-gray-400 leading-6">
                    6751 Columbia Gateway Dr.,<br />
                    3rd floor, Columbia,<br />
                    MD 21046
                  </address>
                </div>

                {/* Row 1 - Col 3: blank on desktop (spacer) */}
                <div className="hidden md:block" />

                {/* Row 2 - Col 1: Network */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[0].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[0].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Row 2 - Col 2: Product */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[1].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[1].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Row 2 - Col 3: Our Story */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[2].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[2].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Row 3 - Col 1: Technology */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[3].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[3].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Row 3 - Col 2: Highlights */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[4].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[4].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Row 3 - Col 3: Knowledge Center */}
                <div>
                  <h5 className="text-sm font-semibold text-gray-200 mb-3">
                    {rightCols[5].title}
                  </h5>
                  <ul className="text-sm text-gray-400 space-y-2">
                    {rightCols[5].items.map((item, j) => (
                      <li
                        key={j}
                        className="hover:text-white transition cursor-pointer"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ Icon }) => (
  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md">
    <Icon className="text-[#7A4FF3]" />
  </div>
);

export default Footer;
