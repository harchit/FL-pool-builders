import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-8">
        {/* Footer content removed as requested */}
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Aquavida Pools and Spas. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;