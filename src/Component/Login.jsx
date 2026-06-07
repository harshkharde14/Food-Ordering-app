import { useEffect, useState } from "react";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // Form data store karne ke liye state
  const [loginForm, setLoginForm] = useState({
    Name: "",
    Email: "",
    Password: "",
  });

  // Sign In aur Sign Up toggle karne ke liye
  const [isSignIn, setIsSignIn] = useState(true);

  // Programmatically route change karne ke liye
  const navigate = useNavigate();

  // LocalStorage se auth token lena
  const authToken = localStorage.getItem("authToken");

  // Token available ho to object me convert karna
  const tokenParsed = authToken ? JSON.parse(authToken) : null;

  // Component load hone par login status check karna
  useEffect(() => {
    // Agar token hai to direct browse page par bhej do
    if (tokenParsed) {
      navigate("/browse");
    }
  }, [tokenParsed, navigate]);

  // Input field ki value update karne ke liye
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Previous state copy karke current field update karna
    setLoginForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Form submit handle karne ke liye
  const handleLogin = (e) => {
    // Browser ka default form submit behaviour rokna
    e.preventDefault();

    // Validation: Email aur Password required hain
    if (!loginForm.Email || !loginForm.Password) {
      alert("Please enter email and password");
      return;
    }

    // User data localStorage me save karna
    localStorage.setItem("authToken", JSON.stringify(loginForm));

    // Login ke baad browse page par redirect
    navigate("/browse");
  };

  // Sign In / Sign Up form toggle karna
  const toggleForm = () => {
    setIsSignIn(!isSignIn);
  };

  return (
    <div>
      {/* Top Header Component */}
      <Header />

      {/* Full Screen Background Container */}
      <div className="h-screen w-full relative overflow-hidden">
        {/* Background Image */}
        <img
          src="https://img.freepik.com/premium-photo/abstract-food-background-with-ingredients-such-as-fruits-vegetables-spices_124463-5027.jpg?w=740"
          alt="bg"
          className="absolute top-0 left-0 w-full h-full object-cover scale-110"
        />

        {/* Dark Overlay for Better Visibility */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Form Center Alignment */}
        <div className="relative z-10 flex items-center justify-center h-full">
          {/* Login / Signup Form */}
          <form
            onSubmit={handleLogin}
            className="w-80 p-8 rounded-2xl bg-black backdrop-blur-xl border border-white/30 shadow-2xl space-y-5 transition-all duration-300 hover:scale-105"
          >
            {/* Dynamic Heading */}
            <h1 className="text-2xl font-bold text-white text-center">
              {isSignIn ? "Sign In" : "Sign Up"}
            </h1>

            {/* Sign Up mode me Name field show hogi */}
            {!isSignIn && (
              <input
                name="Name"
                type="text"
                placeholder="Enter Name"
                value={loginForm.Name}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none border border-transparent focus:border-white/50 focus:bg-white/30 transition"
              />
            )}

            {/* Email Input Field */}
            <input
              name="Email"
              type="email"
              placeholder="Enter Email"
              value={loginForm.Email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none border border-transparent focus:border-white/50 focus:bg-white/30 transition"
            />

            {/* Password Input Field */}
            <input
              name="Password"
              type="password"
              placeholder="Enter Password"
              value={loginForm.Password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 outline-none border border-transparent focus:border-white/50 focus:bg-white/30 transition"
            />

            {/* Form Submit Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:from-purple-600 hover:to-blue-500 transform hover:scale-105 transition duration-300"
            >
              {isSignIn ? "Sign In" : "Sign Up"}
            </button>

            {/* Sign In / Sign Up Toggle Text */}
            <p
              onClick={toggleForm}
              className="text-sm text-white text-center cursor-pointer hover:underline"
            >
              {isSignIn
                ? "New here? Sign Up"
                : "Already have an Account? Sign In"}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
