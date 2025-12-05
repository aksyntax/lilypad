import React from "react";
import phoneLeft from "../assets/phone-left.svg";
import phoneRight from "../assets/phone-right.svg";

const Hero = () => {
    return (
        <section className="w-full bg-transparent pt-28 pb-20">
            <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-12 
                            flex flex-col md:flex-row items-center gap-8">

                {/* LEFT: Text content */}
                <div className="w-full md:w-1/2 font-lexend">
                    <div className="max-w-xl">

                        {/* Decorative line + Welcome label */}
                        <div className="flex items-center gap-3 mb-4">
                            <span
                                className="inline-block rounded-sm"
                                style={{ width: 28, height: 4, backgroundColor: "#9E2349" }}
                            />
                            <p className="text-sm font-medium" style={{ color: "#9E2349" }}>
                                Welcome to the
                            </p>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-6">
                            Unprecedented Era of{" "}
                            <span style={{ color: "#9E2349" }}>Real Estate</span>
                            <br />
                            <span style={{ color: "#9E2349" }}>Investing</span>
                        </h1>

                        {/* Subtext */}
                        <p className="text-gray-600 text-base md:text-lg mb-6">
                            Lilypads uses sophisticated technologies for data-driven decisions in
                            investing, managing and funding commercial real estate assets.
                        </p>

                        {/* CTA + Stats */}
                        <div className="mb-8">

                            {/* Button Row */}
                            <div className="mb-24">
                                <button
                                    className="flex items-center gap-2 bg-[#7A4FF3] text-white font-semibold px-8 py-3 rounded-2xl shadow-md hover:bg-[#6b43d8] transition"
                                >
                                    Start Investing Now
                                    <span className="text-xl leading-none">→</span>
                                </button>
                            </div>

                            {/* Stats Row */}
                            <div className="flex justify-between items-start w-full">
                                <div className="text-sm text-gray-700">
                                    <div className="font-bold text-2xl">658+</div>
                                    <div className="text-gray-500">Properties Registered</div>
                                </div>

                                <div className="text-sm text-gray-700">
                                    <div className="font-bold text-2xl">685+</div>
                                    <div className="text-gray-500">Deals Cracked</div>
                                </div>

                                <div className="text-sm text-gray-700">
                                    <div className="font-bold text-2xl">255+</div>
                                    <div className="text-gray-500">Investors</div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

                {/* RIGHT: Two phones – natural size, responsive */}
                <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                    <div className="flex flex-col md:flex-row items-start gap-6 px-6 md:px-0">

                        {/* LEFT phone */}
                        <img
                            src={phoneLeft}
                            alt="phone left"
                            className="object-contain"
                        />

                        {/* RIGHT phone */}
                        <img
                            src={phoneRight}
                            alt="phone right"
                            className="object-contain"
                        />

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
