import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Virtual Herbal Garden | All Rights Reserved</p>
    </footer>
  );
}

export default Footer;
