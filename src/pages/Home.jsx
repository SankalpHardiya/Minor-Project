import React from "react";
import "../styles/Home.css";
import heroImg from "../assets/plants/hero-bg.jpg";
import video1 from "../assets/plants/video1.mp4";
import neemTree from "../assets/plants/neem_tree.glb?url"; // Use ?url for asset handling in Vite
import '@google/model-viewer';

// AYUSH Logo Imports
import ayurvedaLogo from "../assets/plants/ayurveda.png";
import yogaLogo from "../assets/plants/yoga.png";
import unaniLogo from "../assets/plants/unani.png";
import siddhaLogo from "../assets/plants/siddha.png";
import homeopathyLogo from "../assets/plants/homeopathy.png";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-content">
          <div className="wave-container">
            <h1 className="wave-text">
              {"Discover the Healing Power of AYUSH Herbs – Virtually!"
                .split("")
                .map((char, index) => (
                  <span key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
            </h1>
            <p>
              Explore medicinal plants from Ayurveda, Yoga, Unani, Siddha, and
              Homeopathy anytime, anywhere.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-card">
          <video
            className="about-bg-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={video1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="about-content">
            <h2>Welcome to Your Digital Oasis of Traditional Healing</h2>
            <p>
              Our Virtual Herbal Garden brings the wisdom of ancient practices to
              your fingertips. Dive into interactive experiences that blend modern
              technology with timeless healing knowledge.
            </p>
          </div>
        </div>
      </section>

      {/* AYUSH Description */}
      {/* <section className="ayush-info">
        <h2>Explore AYUSH Systems</h2>
        <p className="ayush-intro">
          The AYUSH systems of medicine — Ayurveda, Yoga, Unani, Siddha, and Homeopathy — 
          focus on holistic healing, natural remedies, and balance between body and mind.
        </p>
        <div className="ayush-grid">
          <div className="ayush-card" style={{ backgroundImage: `url('/assets/ayush/ayurveda.jpg')` }}>
            <div className="ayush-overlay">
              <h3>Ayurveda</h3>
              <p>Healing with natural herbs, detox therapies, and a focus on dosha balance.</p>
            </div>
          </div>
          <div className="ayush-card" style={{ backgroundImage: `url('/assets/ayush/yoga.jpg')` }}>
            <div className="ayush-overlay">
              <h3>Yoga</h3>
              <p>Unite mind and body through asanas, breathing exercises, and meditation.</p>
            </div>
          </div>
          <div className="ayush-card" style={{ backgroundImage: `url('/assets/ayush/unani.jpg')` }}>
            <div className="ayush-overlay">
              <h3>Unani</h3>
              <p>Herbal treatments and regimens derived from ancient Persian medicine.</p>
            </div>
          </div>
          <div className="ayush-card" style={{ backgroundImage: `url('/assets/ayush/siddha.jpg')` }}>
            <div className="ayush-overlay">
              <h3>Siddha</h3>
              <p>Traditional South Indian healing with herbs, minerals, and spiritual therapy.</p>
            </div>
          </div>
          <div className="ayush-card" style={{ backgroundImage: `url('/assets/ayush/homeopathy.jpg')` }}>
            <div className="ayush-overlay">
              <h3>Homeopathy</h3>
              <p>Natural remedies in micro-doses to stimulate the body’s self-healing power.</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* AYUSH Description */}
<section className="ayush-info">
  <h2>Explore AYUSH Systems</h2>
  <p className="ayush-intro">
    The AYUSH systems of medicine — Ayurveda, Yoga, Unani, Siddha, and Homeopathy — 
    focus on holistic healing, natural remedies, and balance between body and mind.
  </p>
   <div className="ayush-grid">
    <div className="ayush-card">
      <div className="ayush-overlay">
        <div className="ayush-logo">
          <img src={ayurvedaLogo} alt="Ayurveda Logo" />
        </div>
        <h3>Ayurveda</h3>
        <p>Healing with natural herbs, detox therapies, and a focus on dosha balance.</p>
      </div>
    </div>
     <div className="ayush-card">
      <div className="ayush-overlay">
        <div className="ayush-logo">
          <img src={yogaLogo} alt="Yoga Logo" />
        </div>
        <h3>Yoga</h3>
        <p>Unite mind and body through asanas, breathing exercises, and meditation.</p>
      </div>
    </div>
      <div className="ayush-card">
      <div className="ayush-overlay">
        <div className="ayush-logo">
          <img src={unaniLogo} alt="Unani Logo" />
        </div>
        <h3>Unani</h3>
        <p>Herbal treatments and regimens derived from ancient Persian medicine.</p>
      </div>
    </div>
        <div className="ayush-card">
      <div className="ayush-overlay">
        <div className="ayush-logo">
          <img src={siddhaLogo} alt="Siddha Logo" />
        </div>
        <h3>Siddha</h3>
        <p>Traditional South Indian healing with herbs, minerals, and spiritual therapy.</p>
      </div>
    </div>

     <div className="ayush-card">
      <div className="ayush-overlay">
        <div className="ayush-logo">
          <img src={homeopathyLogo} alt="Homeopathy Logo" />
        </div>
        <h3>Homeopathy</h3>
        <p>Natural remedies in micro-doses to stimulate the body's self-healing power.</p>
      </div>
    </div>
  </div>
</section>


      {/* Virtual Tour Section */}
      <section className="tours">
        <h2>Take a Virtual Tour</h2>
        <p>
          Walk through our virtual herbal gardens and explore 3D models see sample below.⬇
        </p>
        {/* 3D model viewer for Neem Tree */}
        <model-viewer
          src={neemTree}
          alt="3D model of Neem Tree"
          auto-rotate
          camera-controls
          shadow-intensity="1"
          class="neem-model"
        ></model-viewer>
        <a href="/virtual-tour" className="btn-primary">Start Full Tour</a>
      </section>

      {/* Signup Call-to-Action */}
      {/* <section className="signup">
        <h2>Join Our Community</h2>
        <p>Sign up to bookmark plants, take notes, and receive exclusive content.</p>
        <a href="/signup" className="btn-secondary">Sign Up</a>
      </section> */}
    </div>
  );
}

export default Home;
