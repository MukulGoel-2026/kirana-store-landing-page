import React from "react";
import { products } from "../data/Data";

const Products = ({ setCart, cart }) => {
  const toggleItem = (productName) => {
    setCart((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName],
    );
  };
  return (
    <section id="quickorder" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Quick Essentials List</h2>
          <p className="text-gray-600">
            Tap items to add them to your WhatsApp list!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((p) => {
            const isSelected = cart.includes(p.name);
            return (
              <div
                key={p.id}
                onClick={() => toggleItem(p.name)}
                className={`relative p-4 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? "border-green-500 bg-green-50"
                    : "bg-gray-50 hover:border-green-300"
                }`}
              >
                <div
                  className={`absolute top-2 right-2 w-5 h-5 rounded-full border flex items-center justify-center ${
                    isSelected
                      ? "bg-green-500 border-green-500"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {isSelected && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">📦</div>
                  <h4 className="font-bold text-sm text-gray-800">{p.name}</h4>
                  <p className="text-green-600 text-xs font-bold mt-1">
                    {p.price}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
