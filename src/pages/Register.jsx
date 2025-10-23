import { Eye, EyeOff, Mail, Lock, Shield, User } from "lucide-react";
import "./Register.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    // Registration logic here
    console.log("Register:", formData);
    navigate("/login");
  };

  return (
    <div className="register-root min-h-screen bg-gradient-to-br from-green-50 via-white to-indigo-50 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="navbar sticky-navbar flex items-center justify-between px-8 py-4 bg-white/80 shadow-md rounded-b-2xl">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          {" "}
          <Shield className="logo-icon text-green-600" />{" "}
          <span className="logo font-bold text-xl text-green-700">
            IntelliNet
          </span>{" "}
        </div>
        <div className="flex gap-6">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </div>
        <button
          className="cta-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </nav>
      <div className="flex flex-1 items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Left Side: Welcome & Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-indigo-100 p-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight text-center">
              Create Account
            </h1>
            <p className="text-gray-700 text-lg text-center mb-6">
              Join IntelliNet and experience smarter IT management.
            </p>
            <img
              src="https://undraw.co/api/illustrations/undraw_sign_up_n6im?color=059669"
              alt="Register Illustration"
              className="w-48 h-48 object-contain"
            />
          </div>
          {/* Right Side: Register Form */}
          <form
            className="register-card flex flex-col justify-center px-8 py-12 md:p-12 w-full"
            onSubmit={handleSubmit}
          >
            <div className="mb-8 md:mb-10 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Sign Up
              </h2>
              <p className="text-gray-600 text-base">
                Create your IntelliNet account below
              </p>
            </div>
            {error && (
              <div className="text-red-600 font-semibold mb-4 text-center">
                {error}
              </div>
            )}
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label
                  className="register-label block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="name"
                >
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="register-input pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                  <User className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              {/* Email */}
              <div>
                <label
                  className="register-label block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="email"
                >
                  Email
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="register-input pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                  <Mail className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              {/* Password */}
              <div>
                <label
                  className="register-label block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type="password"
                    name="password"
                    className="register-input pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Create a password"
                  />
                  <Lock className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              {/* Confirm Password */}
              <div>
                <label
                  className="register-label block text-sm font-semibold text-gray-700 mb-2"
                  htmlFor="confirmPassword"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    className="register-input pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Confirm your password"
                  />
                  <Lock className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              {/* Sign Up button */}
              <button
                type="submit"
                className="register-btn w-full bg-gradient-to-r from-green-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-indigo-600 transform hover:scale-[1.03] transition-all shadow-lg hover:shadow-xl text-lg"
              >
                Sign Up
              </button>
              {/* Switch to Login */}
              <p className="text-center text-sm mt-6 text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-green-600 hover:text-indigo-700 transition-colors"
                >
                  Login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
