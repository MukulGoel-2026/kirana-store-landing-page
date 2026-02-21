import React from "react";
import { categories } from "../data/Data";

const Categories = () => {
  return (
    <section id="categories" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition cursor-pointer group"
            >
              <div
                className={`h-32 ${category.bgColor} flex items-center justify-center ${category.hoverColor} transition`}
              >
                <img
                  src={category.image}
                  className="w-16 h-16 opacity-80"
                  alt={category.name}
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-gray-800">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
