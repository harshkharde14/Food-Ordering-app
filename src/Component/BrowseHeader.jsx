import React from "react";
import { useNavigate } from "react-router-dom";

const BrowseHeader = () => {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };
  return (
    <header className="bg-black text-white shadow-md">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
            alt="logo"
            className="w-10 h-10"
          />
          <h1 className="text-2xl font-bold">Food App</h1>
        </div>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <span className="cursor-pointer hover:text-yellow-400">Home</span>

          <span className="cursor-pointer hover:text-yellow-400">About</span>

          <button
            className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600"
            onClick={handleLogOut}
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default BrowseHeader;
