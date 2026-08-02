import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-8">
        {/* Brand Section */}
        <div className="flex flex-col items-center gap-6 max-w-lg">
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center group cursor-pointer"
          >
            <span className="text-[10px] font-bold text-[#7AD1E4] uppercase tracking-tighter mb-1 leading-none transition-colors group-hover:text-blue-300">
              Aquavida Pools and Spas
            </span>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full overflow-hidden border border-[#7AD1E4]/30 bg-white flex items-center justify-center transition-transform group-hover:scale-105">
                <img src="/logo.png" alt="Aquavida Logo" className="h-full w-full object-cover scale-125" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-lg leading-none text-white transition-colors group-hover:text-blue-200">
                  Aquavida
                </span>
                <span className="text-[10px] font-medium tracking-wider uppercase text-[#7AD1E4] transition-colors group-hover:text-blue-300">
                  Pools & Spas
                </span>
              </div>
            </div>
          </Link>
          <p className="text-sm leading-relaxed">
            Premium custom pool builders dedicated to excellence across the Dallas-Fort Worth metroplex. 
            We turn your backyard dreams into reality with expert craftsmanship and personalized service.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;