import React, { useState } from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [showSettings, setShowSettings] = useState(false);

  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  return (
    <>
      {/* 🔥 NAVBAR ANIMATION STYLES */}
      <style>
        {`
        .pm-navbar {
          position: relative;
          background: linear-gradient(270deg, #11998e, #38ef7d);
          background-size: 400% 400%;
          animation: navGradient 10s ease infinite;
          overflow: hidden;
        }

        @keyframes navGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .pm-navbar::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px);
          background-size: 40px 40px;
          opacity: 0.3;
          animation: gridMoveNav 20s linear infinite;
        }

        @keyframes gridMoveNav {
          from { background-position: 0 0; }
          to { background-position: 40px 40px; }
        }

        .nav-icon {
          position: absolute;
          font-size: 1.6rem;
          opacity: 0.7;
          animation: floatNavIcon 12s infinite ease-in-out;
        }

        .nav-icon:nth-child(1) { left: 8%; top: 15%; }
        .nav-icon:nth-child(2) { left: 45%; top: 10%; animation-duration: 15s; }
        .nav-icon:nth-child(3) { left: 75%; top: 18%; animation-duration: 18s; }

        @keyframes floatNavIcon {
          0% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0); }
        }

        .pm-brand {
          font-weight: bold;
          letter-spacing: 1px;
          animation: fadeSlide 1s ease;
        }

        @keyframes fadeSlide {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .pm-btn {
          margin-right: 10px;
          padding: 6px 14px;
          border-radius: 20px;
          background: rgba(255,255,255,0.2);
          color: #fff !important;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .pm-btn:hover {
          background: #ffffff;
          color: #11998e !important;
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }

        .pm-btn:active {
          transform: scale(0.95);
        }

        /* SETTINGS DROPDOWN */
        .settings-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          background: rgba(255,255,255,0.95);
          border-radius: 8px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          overflow: hidden;
          margin-top: 5px;
          min-width: 160px;
          z-index: 10;
          transition: all 0.3s ease;
        }

        .settings-dropdown a {
          display: block;
          padding: 10px 15px;
          text-decoration: none;
          color: #11998e;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .settings-dropdown a:hover {
          background: #11998e;
          color: #fff;
        }
        `}
      </style>

      <nav className="navbar navbar-expand-lg navbar-dark pm-navbar">
        {/* floating icons */}
        <span className="nav-icon">📦</span>
        <span className="nav-icon">🛒</span>
        <span className="nav-icon">📊</span>

        <div className="container-fluid position-relative">
          <span className="navbar-brand pm-brand">
            Product Management System
          </span>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="ms-auto d-flex flex-wrap align-items-center position-relative">
              <Link to="/" className="pm-btn">
                🏠 Home
              </Link>

              <Link to="/addProduct" className="pm-btn">
                ➕ Add Product
              </Link>

              <Link to="/" className="pm-btn">
                📋 View Products
              </Link>

              <Link to="/" className="pm-btn">
                📊 Dashboard
              </Link>

              {/* SETTINGS BUTTON */}
              <div className="position-relative">
                <button className="pm-btn" onClick={toggleSettings}>
                  ⚙ Settings
                </button>

                {showSettings && (
                  <div className="settings-dropdown">
                    <Link to="/">Profile</Link>
                    <Link to="/">Preferences</Link>
                    <Link to="/">Logout</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
