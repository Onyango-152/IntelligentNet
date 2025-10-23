import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react";
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", formData);
    // Simulate successful login and redirect to home
    navigate("/");
  };

  return (
    <div className="login-root min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="navbar sticky-navbar flex items-center justify-between px-8 py-4 bg-white/80 shadow-md rounded-b-2xl">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <Shield className="logo-icon text-green-600" />
          <span className="logo font-bold text-xl text-green-700">IntelliNet</span>
        </div>
        <div className="flex gap-6">
          <Link to="/LandingPage" className="nav-link">Home</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </div>
        <button className="cta-btn" onClick={() => navigate("/register")}>Sign Up</button>
      </nav>
      <div className="flex flex-1 items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Left Side: Welcome & Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-indigo-100 p-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-6 shadow-lg">
              <Mail className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight text-center">Welcome Back!</h1>
            <p className="text-gray-700 text-lg text-center mb-6">Sign in to your IntelliNet account and manage your IT infrastructure smarter.</p>
            <img src="https://undraw.co/api/illustrations/undraw_secure_login_pdn4?color=059669" alt="Login Illustration" className="w-48 h-48 object-contain" />
          </div>
          {/* Right Side: Login Form */}
          <form className="login-card flex flex-col justify-center px-8 py-12 md:p-12 w-full" onSubmit={handleSubmit}>
            <div className="mb-8 md:mb-10 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
              <p className="text-gray-600 text-base">Access your dashboard below</p>
            </div>
            <div className="space-y-6">
              {/* Email */}
              <div>
                <label className="login-label block text-sm font-semibold text-gray-700 mb-2" htmlFor="email">Email Address</label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="login-input pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <Mail className="login-icon absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="login-label block text-sm font-semibold text-gray-700 mb-2" htmlFor="password">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    className="login-input pl-10 pr-10 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-gray-50"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <Lock className="login-icon absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Login button */}
              <button
                type="submit"
                className="login-btn w-full bg-gradient-to-r from-green-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-indigo-600 transform hover:scale-[1.03] transition-all shadow-lg hover:shadow-xl text-lg"
              >
                Login
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500 font-medium">Or continue with</span>
                </div>
              </div>

              {/* Google sign in */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 border-2 border-gray-300 rounded-xl py-3 hover:bg-gray-50 hover:border-gray-400 transition-all font-medium text-gray-700"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span>Google</span>
              </button>

              {/* Register link */}
              <p className="text-center text-sm mt-6 text-gray-600">
                Don't have an account?{" "}
                <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}