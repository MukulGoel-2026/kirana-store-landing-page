import React, { useState } from "react";
import Categories from "./components/Categories";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Products from "./components/Products";

const App = () => {
  const [cart, setCart] = useState([]);
  
  return (
    <div className="font-sans text-gray-800 bg-white selection:bg-green-100">
      {/* Navigation */}
      <Navbar />
      {/* Hero Section */}
      <Hero />
      {/* Features */}
      <Features />
      {/* Categories */}
      <Categories />
      {/* Quick Order List */}
      <Products cart={cart} setCart={setCart} />
      {/* Floating Cart */}
      <Cart cart={cart} setCart={setCart} />
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
