import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./dashboard.css";
import project from "../assets/projects/project.jpg";
import connect from "../assets/projects/ConnectPeople.avif";

const heroImages = [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  ];
const Dashboard = () => {
  const [hideHeader, setHideHeader] = useState(false);
  const [fadeHero, setFadeHero] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);


  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 80){
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }
    };
  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeHero(true);

      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % heroImages.length);
        setFadeHero(false);
      }, 800);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  
  const Logout = () =>{


    var navigate = useNavigate();
    navigate("/");
  }

  return (
    <div className="dashboard">

      {/* HEADER */}
      <header className={`header ${hideHeader ? "scrolled" : ""}`}>
  {/* LEFT: Logo */}
  <div className="header-left">
    <h2 className="logo">MyApp</h2>
  </div>

  {/* CENTER: Menu */}
  <nav className="header-menu">
    <a href="#dashboard">Dashboard</a>
    <a href="#projects">Projects</a>
    <a href="#teams">Teams</a>
    <a href="#reports">Reports</a>
    <a href="#analytics">Analytics</a>
    <a href="#settings">Settings</a>
  </nav>

  {/* RIGHT: Logout */}
  <div className="header-right" onClick={Logout}>
    <a href="#logout" className="logout-btn">Logout</a>
  </div>
</header>



      {/* HERO / SLIDER */}
      <section
      className={`hero ${fadeHero ? "fade" : ""}`}
      style={{ "--hero-bg": `url(${heroImages[currentImage]})` }}
    >
      <div className="hero-content">
        <h1>Welcome to Dashboard</h1>
        <p>Search anything quickly</p>

        <div className="search-box">
          <input type="text" placeholder="Search..." />
          <button>Search</button>
        </div>
      </div>
    </section>




      <section className="intro-section">
  {/* Top Row */}
  <div className="intro-top">
    <div className="intro-text">
      <h2>Introducing Our Projects</h2>
      <p>Explore the innovative projects our teams are working on and stay updated with the latest developments.</p>
      <button className="btn primary">Continue</button>
    </div>
    <div className="intro-image">
      <img src={project} alt="Projects" />
    </div>
  </div>

  {/* Bottom Row */}
  <div className="intro-bottom">
    <div className="intro-image">
      <img src={connect} alt="Connections" />
    </div>
    <div className="intro-text">
      <h2>Build Meaningful Connections</h2>
      <p>Create connections, collaborate with teams, and stay in sync across projects. Your network is key to success.</p>
      <button className="btn secondary">Learn More</button>
    </div>
  </div>
</section>













      {/* BODY CONTENT */}
      <section className="content">

<div className="tile">
  <div className="tile-image">
    <img
      src="https://images.unsplash.com/photo-1549924231-f129b911e442"
      alt="Company"
    />
  </div>

  <div className="tile-body">
    <img
      className="company-logo"
      src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png"
      alt="Logo"
    />
    <h3>Tech Corp</h3>
    <p>San Francisco, USA</p>
  </div>
</div>

<div className="tile">
  <div className="tile-image">
    <img
      src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
      alt="Company"
    />
  </div>

  <div className="tile-body">
    <img
      className="company-logo"
      src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
      alt="Logo"
    />
    <h3>Cloud Systems</h3>
    <p>London, UK</p>
  </div>
</div>

<div className="tile">
  <div className="tile-image">
    <img
      src="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
      alt="Company"
    />
  </div>

  <div className="tile-body">
    <img
      className="company-logo"
      src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
      alt="Logo"
    />
    <h3>Analytics Pro</h3>
    <p>Bangalore, India</p>
  </div>
</div>

{/* NEW COMPANY */}
<div className="tile">
  <div className="tile-image">
    <img
      src="https://images.unsplash.com/photo-1497366216548-37526070297c"
      alt="Company"
    />
  </div>

  <div className="tile-body">
    <img
      className="company-logo"
      src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
      alt="Logo"
    />
    <h3>Media Labs</h3>
    <p>Toronto, Canada</p>
  </div>
</div>
<div className="load-more-wrapper">
  <button className="btn load-more-btn">
    Load More Companies
  </button>
</div>
      </section>




      <section className="feature-section">
  <div className="feature-card">
    <div className="feature-icon">📘</div>
    <h4>Learn the Latest Skills</h4>
    <p>
      Explore trending technologies and tools designed to help you stay ahead
      in your professional journey.
    </p>
  </div>

  <div className="feature-card">
    <div className="feature-icon">🚀</div>
    <h4>Get Ready for a Career</h4>
    <p>
      Build real-world experience through guided projects and structured
      learning paths.
    </p>
  </div>

  <div className="feature-card">
    <div className="feature-icon">🎓</div>
    <h4>Earn a Certificate</h4>
    <p>
      Validate your skills with industry-recognized certificates and boost
      your resume.
    </p>
  </div>
</section>










      <footer className="dashboard-footer">
  <div className="footer-column">
    <h2 className="footer-logo">MyApp</h2>
    <p>Making your dashboard smarter and faster.</p>
  </div>

  <div className="footer-column">
    <h3>Quick Links</h3>
    <ul>
      <li><a href="#dashboard">Dashboard</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#teams">Teams</a></li>
      <li><a href="#reports">Reports</a></li>
      <li><a href="#analytics">Analytics</a></li>
      <li><a href="#settings">Settings</a></li>
    </ul>
  </div>

  <div className="footer-column">
    <h3>Follow Us</h3>
    <ul>
      <li><a href="https://facebook.com" target="_blank">Facebook</a></li>
      <li><a href="https://instagram.com" target="_blank">Instagram</a></li>
      <li><a href="https://twitter.com" target="_blank">Twitter</a></li>
      <li><a href="https://linkedin.com" target="_blank">LinkedIn</a></li>
    </ul>
  </div>

  <div className="footer-column">
    <h3>Contact</h3>
    <p>123 Green Street,</p>
    <p>Bangalore, India</p>
    <p>Email: info@myapp.com</p>
    <p>Phone: +91 1234567890</p>
  </div>
</footer>






    </div>
  );
};

export default Dashboard;
