import { useState } from "react";
import logo from "../assets/logo.png";

const SideBar = ({ selectedTab, setSelectedTab }) => {
  const [collapsed, setCollapsed] = useState(false);

  const handleOnClick = (tabName) => {
    setSelectedTab(tabName);
  };

  return (
    <main className="d-flex flex-nowrap">
      {/* Sidebar */}
      <div
        className={`d-flex flex-column p-3 glass-sidebar ${
          collapsed ? "collapsed" : ""
        }`}
        style={{ width: collapsed ? "80px" : "255px" }}
      >

        {/* Nav Items */}
        <ul className="nav nav-pills flex-column mb-auto">
          <li onClick={() => handleOnClick("Home")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Home" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-house-door me-2"></i>
              {!collapsed && "Home"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Search")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Search" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-search me-2"></i>
              {!collapsed && "Search"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Create")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Create" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-plus-circle me-2"></i>
              {!collapsed && "Create"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Notifications")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Notifications" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-bell me-2"></i>
              {!collapsed && "Notifications"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Profile")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Profile" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-person-circle me-2"></i>
              {!collapsed && "Profile"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Settings")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Settings" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-gear me-2"></i>
              {!collapsed && "Settings"}
            </a>
          </li>

          <li onClick={() => handleOnClick("Trending")}>
            <a
              href="#"
              className={`nav-link ${
                selectedTab === "Trending" ? "active" : "text-white"
              }`}
            >
              <i className="bi bi-graph-up-arrow me-2"></i>
              {!collapsed && "Trending"}
            </a>
          </li>
        </ul>
        <hr />
      </div>

      {/* Custom CSS */}
      <style>{`
        /* Glassmorphism Sidebar */
        .glass-sidebar {
          background: rgba(20, 20, 20, 20);
          backdrop-filter: blur(12px);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          min-height: 100vh;
          transition: all 0.3s ease-in-out;
        }

        .glass-sidebar.collapsed {
          width: 80px !important;
        }

        /* Nav Links */
        .glass-sidebar .nav-link {
          color: #ddd !important;
          border-radius: 8px;
          margin: 4px 0;
          padding: 10px 12px;
          transition: 0.3s;
          display: flex;
          align-items: center;
        }

        /* Hover Effect */
        .glass-sidebar .nav-link:hover {
          color: #ffc107 !important;
          background: rgba(255, 255, 255, 0.1);
          transform: translateX(5px);
        }

        /* Active Tab */
        .glass-sidebar .active {
          background: #ffc107 !important;
          color: #000 !important;
          font-weight: 600;
          box-shadow: 0 0 12px rgba(255, 193, 7, 0.6);
        }

        /* Dropdown */
        .glass-sidebar .dropdown-menu {
          background: rgba(30, 30, 30, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 10px;
        }
        .glass-sidebar .dropdown-item:hover {
          background: rgba(255, 193, 7, 0.2);
          color: #ffc107 !important;
        }
      `}</style>
    </main>
  );
};

export default SideBar;
