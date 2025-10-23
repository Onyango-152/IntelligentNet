import { Shield, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-root min-h-screen bg-gradient-to-br from-green-50 via-white to-indigo-50 px-4 py-8">
      <nav className="navbar sticky-navbar flex items-center justify-between px-8 py-4 mb-8 bg-white/80 shadow-md rounded-b-2xl">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}> <Shield className="logo-icon text-green-600" /> <span className="logo font-bold text-xl text-green-700">IntelliNet</span> </div>
        <div className="flex gap-6">
          <a href="/" className="nav-link">Home</a>
          <a href="/contact" className="nav-link">Contact</a>
        </div>
        <button className="cta-btn" onClick={() => navigate("/login")}>Login</button>
      </nav>
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="contact-card bg-white rounded-3xl shadow-2xl p-10 border border-gray-100 w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Contact Me</h1>
            <p className="text-gray-600 text-base">I'd love to hear from you! Fill out the form below and I'll get back to you soon.</p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="name">Name</label>
              <div className="relative">
                <input id="name" name="name" type="text" placeholder="Your Name" className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50" value={form.name} onChange={handleChange} required />
                <Shield className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="email">Email</label>
              <div className="relative">
                <input id="email" name="email" type="email" placeholder="you@example.com" className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50" value={form.email} onChange={handleChange} required />
                <Mail className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="message">Message</label>
              <div className="relative">
                <textarea id="message" name="message" rows={4} placeholder="Type your message..." className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50 resize-none" value={form.message} onChange={handleChange} required />
                <Phone className="absolute left-2 top-4 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-indigo-500 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-indigo-600 transform hover:scale-[1.03] transition-all shadow-lg hover:shadow-xl text-lg flex items-center justify-center gap-2">
              <Send className="w-5 h-5" /> Send Message
            </button>
            {submitted && <div className="text-green-600 text-center font-semibold mt-2">Thank you! Your message has been sent.</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
