import "./LandingPage.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Shield, Zap, Brain, Star, Users, ArrowRight } from "lucide-react";

const features = [
  { icon: <Zap />, title: "AI Monitoring", desc: "Real-time infrastructure monitoring powered by AI." },
  { icon: <Brain />, title: "Smart Troubleshooting", desc: "Automated issue detection and guided solutions." },
  { icon: <Users />, title: "Team Collaboration", desc: "Connect users, technicians, and managers seamlessly." },
];

const testimonials = [
  { name: "Jane Doe", quote: "IntelliNet transformed our IT operations!", company: "Acme Corp" },
  { name: "John Smith", quote: "The AI assistant is a game changer.", company: "TechFlow" },
];

const blogPosts = [
  { title: "How AI is Revolutionizing IT", date: "Sep 2025", summary: "Discover the latest trends in AI-powered infrastructure." },
  { title: "Top 5 Network Issues & Solutions", date: "Aug 2025", summary: "Learn how to solve common network problems efficiently." },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-root">
      {/* 1. Navigation Bar */}
      <nav className="navbar sticky-navbar">
        <div className="nav-container">
          <div className="logo-section" onClick={() => navigate("/")}> <Shield className="logo-icon" /> <span className="logo">IntelliNet</span> </div>
          <div className="nav-links desktop-nav">
            <a href="#about" className="nav-link">About</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#blog" className="nav-link">Blog</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <button className="cta-btn" onClick={() => navigate("/login")}>Get Started</button>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="hero improved-hero">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <div className="hero-badge improved-badge">
            <Zap className="badge-icon" />
            <span>AI-Powered Infrastructure Monitoring</span>
          </div>
          <h1 className="hero-title improved-title">
            Intelligent IT Infrastructure
            <span className="hero-title-gradient">Monitoring & Support</span>
          </h1>
          <p className="hero-subtitle improved-subtitle">
            Monitor servers, networks, and power systems with AI-powered troubleshooting.
          </p>
          <button className="cta-btn" onClick={() => navigate("/login")}>Start Free Trial <ArrowRight className="btn-icon" /></button>
        </motion.div>
      </section>

      {/* 3. About Section */}
      <section id="about" className="about-section">
        <h2 className="section-title">About IntelliNet</h2>
        <p className="section-desc">IntelliNet is your all-in-one solution for smart, secure, and scalable IT infrastructure management. Our platform leverages AI to keep your systems running smoothly and your team connected.</p>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="features-section">
        <h2 className="section-title">Key Features</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="testimonials-section">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <Star className="testimonial-icon" />
              <blockquote>“{t.quote}”</blockquote>
              <div className="testimonial-name">{t.name}, {t.company}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Call-to-Action Section */}
      <section className="cta-section">
        <button className="cta-btn" onClick={() => navigate("/register")}>Sign Up Now</button>
      </section>

      {/* 7. Blog / News Section */}
      <section id="blog" className="blog-section">
        <h2 className="section-title">Latest News</h2>
        <div className="blog-cards">
          {blogPosts.map((b, i) => (
            <div key={i} className="blog-card">
              <h3 className="blog-title">{b.title}</h3>
              <div className="blog-date">{b.date}</div>
              <p className="blog-summary">{b.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="footer improved-footer">
        <div className="footer-content">
          <div className="footer-logo"><Shield className="footer-logo-icon"/> IntelliNet</div>
          <div className="footer-links">
            <a href="#about">About</a> | <a href="#features">Features</a> | <a href="#blog">Blog</a> | <a href="#contact">Contact</a>
          </div>
          <p className="footer-text">© 2025 IntelliNet | Built with ❤️ by Edwin</p>
        </div>
      </footer>
    </div>
  );
}
