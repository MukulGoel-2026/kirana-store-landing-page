import { Mail, Phone, Store } from "lucide-react";
import React from "react";
import { footerData } from "../data/Data";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-12">
        <div>
          <div className="flex items-center mb-4">
            <Store className="text-green-400 mr-2" />
            <span className="font-bold text-xl">Apna Kirana</span>
          </div>
          <p className="text-gray-400 text-sm">
            Serving the community with fresh products since 1998.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-green-400">Visit Store</h4>
          <p className="text-gray-400 text-sm">{footerData.address}</p>
          <p className="text-green-400 text-sm font-semibold mt-2">
            {footerData.timings}
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-green-400">Contact</h4>
          <a
            href={`tel:+91${footerData.phone}`}
            className="flex items-center text-gray-400 hover:text-white mb-2"
          >
            <Phone size={14} className="mr-2" /> +91 {footerData.phone}
          </a>
          <a
            href={`mailto:${footerData.email}`}
            className="flex items-center text-gray-400 hover:text-white"
          >
            <Mail size={14} className="mr-2" /> {footerData.email}
          </a>
        </div>
      </div>
      <div className="text-center pt-8 text-gray-500 text-xs">
        &copy; 2026 Apna Kirana Store.
      </div>
    </footer>
  );
};

export default Footer;
