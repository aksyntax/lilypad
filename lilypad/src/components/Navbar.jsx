import logo from "../assets/logo.svg";
import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
    const [navOpen, setNavOpen] = useState(false);

    const navLinks = [
        "Home",
        "Network",
        "Product",
        "Technology",
        "Our Story",
        "Knowledge Center",
    ];

    return (
        <div className="w-full fixed top-0 left-0 z-50 bg-transparent">
            <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 py-4">

                {/* LOGO */}
                <div className="flex items-center gap-2 cursor-pointer mr-6">
                    <img src={logo} alt="logo" />
                </div>


                {/* NAV LINKS (Desktop) */}
                <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium flex-1">
                    {navLinks.map((item, index) => (
                        <li
                            key={index}
                            className="relative group cursor-pointer hover:text-purple-600 duration-200"
                        >
                            {item}

                            {/* Hover Dot */}
                            <span
                                className="
          absolute left-1/2 -bottom-1
          w-2 h-2 bg-purple-600 rounded-full
          transform -translate-x-1/2
          scale-0 group-hover:scale-100
          transition-transform duration-300
        "
                            ></span>
                        </li>
                    ))}
                </ul>


                {/* BUTTONS (Desktop) */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="px-6 py-2 border border-white/50 rounded-full text-white bg-transparent backdrop-blur-lg hover:bg-white hover:text-purple-600 duration-300">
                        Contact Us
                    </button>

                    <button className="px-6 py-2 rounded-full bg-white text-purple-600 font-semibold hover:bg-purple-100 duration-300">
                        Log In
                    </button>
                </div>

                {/* MOBILE MENU TOGGLE */}
                <div className="md:hidden cursor-pointer" onClick={() => setNavOpen(!navOpen)}>
                    {navOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
                </div>
            </div>

            {/* MOBILE MENU */}
            <div
                className={`md:hidden fixed top-0 left-0 h-full w-[70%] bg-white shadow-lg p-6 transform duration-300 ${navOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <h2 className="text-2xl font-bold text-purple-600 mb-6">Menu</h2>

                <ul className="flex flex-col gap-6 text-gray-700 font-medium">
                    {navLinks.map((item, index) => (
                        <li key={index} className="hover:text-purple-600 duration-200">{item}</li>
                    ))}
                </ul>

                <div className="mt-10 flex flex-col gap-4">
                    <button className="px-6 py-2 border border-purple-500 rounded-full text-purple-600 hover:bg-purple-100 duration-300">
                        Contact Us
                    </button>
                    <button className="px-6 py-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 duration-300">
                        Log In
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
