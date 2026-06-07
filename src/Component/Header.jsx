import React from "react";

const Header = () => {
  return (
    <div
      className="fixed top-0 left-0 w-full z-50 
                    flex items-center justify-between 
                    px-6 py-3 
                    bg-white/10 backdrop-blur-xl 
                    border-b border-white/20 
                    shadow-lg"
    >
      <img
        src="https://png.pngtree.com/png-clipart/20190520/original/pngtree-food-logo-designs-with-spoon-and-fork-png-image_4158238.jpg"
        alt="Logo"
        className="h-20 w-20 object-contain bg-transparent
             hover:scale-110 transition duration-300 cursor-pointer"
      />
      <button
        className="px-5 py-2 rounded-full 
                         bg-gradient-to-r from-blue-500 to-purple-600 
                         text-white font-semibold 
                         shadow-md 
                         hover:from-purple-600 hover:to-blue-500 
                         hover:scale-105 
                         transition duration-300"
      >
        Login
      </button>
    
    </div>
  );
};

export default Header;
