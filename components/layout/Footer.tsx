import React from "react";

const Footer = () => {
  return (
    <footer className="bg-background-secondary border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} IE-Companion. IE University Prototype.
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-yellow-500/80 text-sm font-medium">
              ⚠️ Prototype — Do not enter personal or sensitive data.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

