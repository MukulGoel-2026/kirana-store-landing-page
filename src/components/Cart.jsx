import { MessageCircle, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";

const Cart = ({ cart, setCart }) => {
  const [isCartVisible, setIsCartVisible] = useState(false);

  // Sync cart visibility with cart length
  useEffect(() => {
    setIsCartVisible(cart.length > 0);
  }, [cart]);

  const clearList = () => setCart([]);

  const orderViaWhatsapp = () => {
    const items = cart.join("%0a- ");
    const text = `Namaste! I want to order the following items:%0a- ${items}%0a%0aPlease confirm availability.`;
    window.open(`https://wa.me/9667753197?text=${text}`, "_blank");
  };
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 transform ${
        isCartVisible ? "translate-y-0 scale-100" : "translate-y-32 scale-90"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-4 w-72 border border-green-100">
        <div className="flex justify-between items-center border-b pb-2 mb-2">
          <h4 className="font-bold text-gray-800 flex items-center gap-2">
            Your List{" "}
            <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">
              {cart.length}
            </span>
          </h4>
          <button
            onClick={clearList}
            className="text-red-500 hover:text-red-700 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <ul className="max-h-32 overflow-y-auto text-sm text-gray-600 mb-3 space-y-1">
          {cart.map((item, idx) => (
            <li
              key={idx}
              className="border-b border-dashed border-gray-100 py-1"
            >
              {item}
            </li>
          ))}
        </ul>
        <button
          onClick={orderViaWhatsapp}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg flex items-center justify-center gap-2 animate-bounce-subtle"
        >
          <MessageCircle size={18} />
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
};

export default Cart;
