import React from "react";
import heroImg from "../assets/hero.png";

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-24 bg-[#f0fdf4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center">
        <div className="w-full md:w-1/2 md:pr-12 text-center md:text-left mt-8 md:mt-0">
          <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4">
            Free Home Delivery within 2km
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Your Daily Essentials, <br />
            <span className="text-green-600">Delivered in 30 Mins</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Fresh vegetables, dairy, pulses, and household items. Order via
            WhatsApp or call us directly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a
              href="#quickorder"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:-translate-y-1"
            >
              Order Now
            </a>
            <a
              href="tel:+919876543210"
              className="bg-white border-2 border-green-600 text-green-600 hover:bg-green-50 font-bold py-3 px-8 rounded-full transition"
            >
              Call Store
            </a>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={heroImg}
            alt="Fresh Veg"
            className="rounded-2xl shadow-2xl w-full max-w-md object-cover h-80 md:h-96"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
