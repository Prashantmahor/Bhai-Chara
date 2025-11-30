import React, { useState } from "react";
import logo from "../assets/logo.png";
const Header = () => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("light-mode");
  };

  return (
    <header
      className={`navbar navbar-expand-lg glass-navbar sticky-top ${
        darkMode ? "dark-theme" : "light-theme"
      }`}
    >
      <div className="container-fluid">
       <img src={logo} alt="" className="logo" />

        {/* Toggle Button (Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active nav-glow" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-glow" href="#">
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-glow" href="#">
                Blogs
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-glow" href="#">
                About
              </a>
            </li>
          </ul>

          {/* Search Bar */}
          <form className="d-flex me-3">
            <input
              className="form-control search-box rounded-pill px-3"
              type="search"
              placeholder="🔍 Search..."
              aria-label="Search"
            />
          </form>

          {/* Auth Buttons + Theme Toggle */}
          <div className="d-flex align-items-center">
            <button className="btn btn-outline-light me-2 rounded-pill px-3">
              Login
            </button>
            <button className="btn btn-warning fw-semibold rounded-pill px-3 me-3">
              Sign Up
            </button>

            {/* Theme Toggle */}
            <button
              className="btn btn-sm btn-outline-warning rounded-circle d-flex align-items-center justify-content-center"
              onClick={toggleTheme}
              style={{ width: "40px", height: "40px" }}
            >
              {darkMode ? (
                <i className="bi bi-sun-fill fs-5"></i>
              ) : (
                <i className="bi bi-moon-fill fs-5"></i>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        /* Glass effect */
        .glass-navbar {
          background: rgba(20, 20, 20, 20);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
          padding: 0.8rem 1rem;
          transition: all 0.4s ease;
        }

        /* Nav links */
        .nav-link {
          font-weight: 500;
          margin: 0 8px;
        }

        .nav-glow:hover {
          color: #ffc107 !important;
          text-shadow: 0 0 10px #ffc107, 0 0 20px #ffc107;
          transition: 0.3s;
        }

        /* Brand */
        .navbar-brand:hover {
          transform: scale(1.05);
          transition: 0.3s ease-in-out;
          text-shadow: 0 0 15px #ffc107;
        }

        /* Search */
        .search-box {
          background: rgba(255, 255, 255, 0.15);
          border: none;
          color: inherit;
        }

        .search-box::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        /* Light Mode */
        .light-mode {
          background: #f5f5f5 !important;
          color: #222 !important;
        }
        .light-mode .glass-navbar {
          background: rgba(255, 255, 255, 0.6) !important;
          border-bottom: 1px solid rgba(0,0,0,0.1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        .light-mode .nav-link {
          color: #222 !important;
        }
        .light-mode .nav-glow:hover {
          color: #ff9800 !important;
          text-shadow: 0 0 10px #ff9800;
        }
        .light-mode .search-box {
          background: rgba(0,0,0,0.05);
          color: #222;
        }
      `}</style>
    </header>
  );
};

export default Header;
