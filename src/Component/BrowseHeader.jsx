import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const BrowseHeader = () => {
  const OnlineStatus = useOnlineStatus();

  const [btnName, setBtnName] = useState("login");

  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };

  const { loggedInUser } = useContext(UserContext);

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
          <li> Status:{OnlineStatus ? "🟢 Online" : "🔴 Offline"}</li>

          <Link to="/grocery" className="cursor-pointer hover:text-yellow-400">
            Grocery
          </Link>
          <Link to="/browse" className="cursor-pointer hover:text-yellow-400">
            Home
          </Link>
          <Link to="/contact" className="cursor-pointer hover:text-yellow-400">
            Contact
          </Link>

          <Link to="/about" className="cursor-pointer hover:text-yellow-400">
            About
          </Link>

          <button
            className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600"
            onClick={handleLogOut}
          >
            Logout
          </button>
          <li className="px-4 font-bold">{loggedInUser }</li>
          <button
            onClick={() => setBtnName(!btnName)}
            className="cursor-pointer text-white  hover:text-yellow-400"
          >
            {btnName ? "LogOut" : "Login"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default BrowseHeader;
