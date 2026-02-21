import React from "react";
import { features } from "../data/Data";

const Features = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 rounded-xl border border-gray-100 text-center hover:shadow-md transition"
          >
            <div
              className={`w-12 h-12 ${f.color} rounded-full flex items-center justify-center mx-auto mb-4`}
            >
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm">
              Reliable service for your home essentials.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
