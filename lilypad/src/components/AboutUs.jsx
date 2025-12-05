// src/components/AboutUs.jsx
import React from "react";
import img1 from "../assets/aboutus1.svg";
import img2 from "../assets/aboutus2.svg";
import img3 from "../assets/aboutus3.svg";
import img4 from "../assets/aboutus4.svg";
import img5 from "../assets/aboutus5.svg";

const features = [
  {
    img: img1,
    title: "Become a Data-Driven Investor",
    desc:
      "Lilypads is the cloud-based real estate investment platform that helps you make data-driven investment decisions and assists with reaching your long term investment objectives.",
  },
  {
    img: img2,
    title: "Lilypads can help you make smarter decisions",
    desc:
      "Streamline your investment evaluation process and collaborate in reaching your long term investment objectives.",
  },
  {
    img: img3,
    title: "Manager Due Diligence",
    desc:
      "Evaluate managers against your objectives using traditional risk metrics with the addition of factor analysis. All it takes is a set of returns.",
  },
  {
    img: img4,
    title: "Optimize Asset Allocation",
    desc:
      "Understand the underlying risk drivers in your portfolio using the Lilypads analysis factors and then optimize that portfolio based on objectives.",
  },
  {
    img: img5,
    title: "Our Subscribers",
    desc:
      "Serving a constellation of global subscribers: Pension funds, Funds of Funds, Banks, Family offices, Asset managers, Wealth Managers.",
  },
];

const AboutUs = () => {
  return (
    <section className="w-full bg-gray-100 py-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-12">

        
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 bg-gray-100
                        divide-y md:divide-y-0 md:divide-x divide-gray-200">

          {/* Top-left: Heading only (first cell) */}
          <div className="p-8 md:p-10 flex items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block rounded-sm" style={{ width: 28, height: 4, backgroundColor: "#9E2349" }} />
                <span className="text-sm font-medium text-[#9E2349]">About Us</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-gray-900 mb-6 max-w-[32rem]">
                Lillypad is the only Real Estate Investment tool you need for your business
              </h2>
            </div>
          </div>

          {/* Feature 1  */}
          <div className="p-8 md:p-10">
            <FeatureCard img={features[0].img} title={features[0].title} desc={features[0].desc} />
          </div>

          {/* Feature 2  */}
          <div className="p-8 md:p-10">
            <FeatureCard img={features[1].img} title={features[1].title} desc={features[1].desc} />
          </div>

          {/*Feature 3  */}
          <div className="p-8 md:p-10">
            <FeatureCard img={features[2].img} title={features[2].title} desc={features[2].desc} />
          </div>

          {/* Feature 4  */}
          <div className="p-8 md:p-10">
            <FeatureCard img={features[3].img} title={features[3].title} desc={features[3].desc} />
          </div>

          {/* Feature 5  */}
          <div className="p-8 md:p-10">
            <FeatureCard img={features[4].img} title={features[4].title} desc={features[4].desc} />
          </div>

        </div>
      </div>
    </section>
  );
};


const FeatureCard = ({ img, title, desc }) => {
  return (
    <div className="grid grid-cols-[56px_1fr] gap-x-4 gap-y-3 items-start">
      {/* icon */}
      <div className="w-25 h-25 rounded-full bg-white shadow-md flex items-center justify-center overflow-hidden ring-4 ring-purple-50">
        <img src={img} alt={title} className="w-25 h-25 object-contain" />
      </div>

      {/* heading */}
      <h3 className="font-semibold text-gray-800 text-base md:text-lg mt-1">
        {title}
      </h3>

      {/* description spanning below, aligned starting under icon */}
      <p className="text-sm text-gray-600 leading-relaxed col-span-2">
        {desc}
      </p>
    </div>
  );
};

export default AboutUs;
