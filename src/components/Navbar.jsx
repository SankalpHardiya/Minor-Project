// import React from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="navbar-logo">
//         🌿 <span>Virtual Herbal Garden</span>
//       </div>
//       <ul className="navbar-links">
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/plants">Plant Info</Link></li>
//         <li><Link to="/virtual-tour">Virtual Tour</Link></li>
//         <li><Link to="/3d-models">3D Models</Link></li>
//         {/* <li><Link to="/login">Login</Link></li>
//         <li><Link to="/signup">Signup</Link></li> */}
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past 100px
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isVisible ? 'navbar-visible' : 'navbar-hidden'}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          🌿 <span>Virtual Herbal Garden</span>
        </div>
        
        <div className="navbar-toggle" onClick={toggleMobileMenu}>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
          <span className={`bar ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </div>

        <ul className={`navbar-links ${isMobileMenuOpen ? 'navbar-links-mobile' : ''}`}>
          <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
          <li><Link to="/plants" onClick={closeMobileMenu}>Plant Info</Link></li>
          <li><Link to="/virtual-tour" onClick={closeMobileMenu}>Virtual Tour</Link></li>
          <li><Link to="/3d-models" onClick={closeMobileMenu}>3D Models</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

