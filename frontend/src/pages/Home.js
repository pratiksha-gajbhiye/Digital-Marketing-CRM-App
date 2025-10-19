import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const features = [
    {
      icon: "👥",
      title: "Client Management",
      description: "Streamline client relationships and track interactions",
    },
    {
      icon: "🚀",
      title: "Campaign Analytics",
      description: "Monitor performance and optimize marketing strategies",
    },
    {
      icon: "📊",
      title: "Real-time Reports",
      description: "Generate insightful reports and track ROI",
    },
    {
      icon: "💬",
      title: "Social Integration",
      description: "Manage multiple social media platforms in one place",
    },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .home-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Inter', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .background-animation {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.1;
        }

        .floating-shape {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
          width: 300px;
          height: 300px;
          top: -150px;
          right: -100px;
          animation-delay: 0s;
        }

        .shape-2 {
          width: 200px;
          height: 200px;
          bottom: -100px;
          left: -50px;
          animation-delay: 2s;
        }

        .shape-3 {
          width: 150px;
          height: 150px;
          top: 50%;
          right: 10%;
          animation-delay: 4s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          padding: 1.5rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo {
          font-size: 1.8rem;
          font-weight: 700;
          color: white;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-icon {
          font-size: 2rem;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #ffd700;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #ffd700;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .hero-section {
          padding-top: 12rem;
          text-align: center;
          color: white;
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          background: linear-gradient(45deg, #fff, #ffd700);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          opacity: ${isVisible ? 1 : 0};
          transform: ${isVisible ? "translateY(0)" : "translateY(30px)"};
          transition: all 0.8s ease;
        }

        .hero-subtitle {
          font-size: 1.4rem;
          margin-bottom: 3rem;
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
          opacity: ${isVisible ? 1 : 0};
          transform: ${isVisible ? "translateY(0)" : "translateY(30px)"};
          transition: all 0.8s ease 0.2s;
        }

        .cta-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          margin-bottom: 4rem;
          opacity: ${isVisible ? 1 : 0};
          transform: ${isVisible ? "translateY(0)" : "translateY(30px)"};
          transition: all 0.8s ease 0.4s;
        }

        .cta-button {
          padding: 1rem 2.5rem;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .cta-primary {
          background: linear-gradient(45deg, #ff6b6b, #ffd93d);
          color: #333;
          box-shadow: 0 10px 30px rgba(255, 107, 107, 0.4);
        }

        .cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(255, 107, 107, 0.6);
        }

        .cta-secondary {
          background: transparent;
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(10px);
        }

        .cta-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-3px);
        }

        .features-section {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          margin: 2rem auto;
          padding: 3rem;
          border-radius: 30px;
          max-width: 1000px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .features-title {
          text-align: center;
          color: white;
          font-size: 2.5rem;
          margin-bottom: 3rem;
          font-weight: 600;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.1);
          padding: 2rem;
          border-radius: 20px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .feature-card:hover {
          transform: translateY(-10px);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .feature-title {
          color: white;
          font-size: 1.3rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .feature-description {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        .rotating-feature {
          text-align: center;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .rotating-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          display: block;
        }

        .rotating-title {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .rotating-description {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.1rem;
        }

        .stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-top: 4rem;
          padding: 0 2rem;
        }

        .stat-card {
          text-align: center;
          color: white;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 700;
          background: linear-gradient(45deg, #ffd700, #ff6b6b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.1rem;
        }

        .footer {
          margin-top: 5rem;
          padding: 2rem;
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s ease-out;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 1rem;
          }

          .nav-links {
            gap: 1rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.1rem;
            padding: 0 1rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          .features-section {
            margin: 1rem;
            padding: 2rem 1rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Background Animation */}
      <div className="background-animation">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">🚀</span>
          MarketFlow CRM
        </div>
        <div className="nav-links">
          <a href="#features" className="nav-link">
            Features
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <Link to="/login" className="nav-link">
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title animate-fade-in">Transform Your Digital Marketing</h1>
        <p className="hero-subtitle">
          All-in-one CRM platform to manage clients, campaigns, and social media. Boost engagement,
          track performance, and grow your business effortlessly.
        </p>

        <div className="cta-buttons">
          <Link to="/signup" className="cta-button cta-primary">
            Start Free Trial
          </Link>
          <Link to="/demo" className="cta-button cta-secondary">
            Watch Demo
          </Link>
        </div>

        {/* Features Grid */}
        <div className="features-section" id="features">
          <h2 className="features-title">Why Choose MarketFlow?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3 className="feature-title">Client Management</h3>
              <p className="feature-description">
                Centralize client data, track interactions, and manage relationships efficiently.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3 className="feature-title">Campaign Analytics</h3>
              <p className="feature-description">
                Real-time insights and performance metrics for all your marketing campaigns.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3 className="feature-title">Social Media Hub</h3>
              <p className="feature-description">
                Schedule, publish, and analyze posts across all social platforms.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3 className="feature-title">Smart Automation</h3>
              <p className="feature-description">
                Automated workflows and notifications to save time and boost productivity.
              </p>
            </div>
          </div>

          {/* Rotating Feature Showcase */}
          <div className="rotating-feature">
            <span className="rotating-icon">{features[currentFeature].icon}</span>
            <h3 className="rotating-title">{features[currentFeature].title}</h3>
            <p className="rotating-description">{features[currentFeature].description}</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Campaigns Managed</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">99%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 MarketFlow CRM. Transform your digital marketing journey.</p>
        <p>
          Ready to get started?{" "}
          <Link to="/signup" style={{ color: "#ffd700", textDecoration: "none" }}>
            Join now
          </Link>
        </p>
      </footer>
    </div>
  );
}
