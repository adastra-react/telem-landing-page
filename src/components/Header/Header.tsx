import React from "react";
import "./Header.css";
import Logo from "../../assets/images/SVG/logo-outline.svg";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="logo-cont">
        <img className="logo-img" src={Logo} alt="Telem logo" />
        <div className="logo-copy">
          <span className="logo-kicker">Smart stays, simplified</span>
          <h1 className="logo-text">telem</h1>
        </div>
      </div>

      <nav className="header-nav" aria-label="Primary">
        <a href="#how-it-works">How it works</a>
        <a href="#platform">Platform</a>
        <a href="#use-cases">Use cases</a>
      </nav>

      <div className="header-actions">
        <button
          className="early-access-button"
          onClick={() => navigate("/early-access")}
        >
          Request early access
        </button>
      </div>
    </header>
  );
}

export default Header;
