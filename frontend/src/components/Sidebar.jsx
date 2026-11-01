
import { useState } from "react";
import "../styles/sidebar.css";

const staffItems = [
  { id: "staff-list", label: "Display all staff" },
  { id: "staff-create", label: "Create staff account" },
  { id: "staff-details", label: "Staff account details" },
  { id: "staff-edit", label: "Edit staff account" },
  { id: "staff-password", label: "Reset password" },
  { id: "staff-status", label: "Activate / Deactivate staff" },
];

function Sidebar({ activeSection, onNavigate, isAdmin = true }) {
  const [manuallyOpened, setManuallyOpened] = useState(null);

  const isStaffSection = activeSection?.startsWith("staff");

  const staffMenuOpen =
    isStaffSection || manuallyOpened === true;

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <div className="brand-mark">IT</div>
        <div className="sidebar-brand-text">
          <h2>IT Asset Tracker</h2>
          <p>Management System</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-label">MAIN MENU</p>

        <button
          type="button"
          className={`sidebar-link ${activeSection === "dashboard" ? "active" : ""}`}
          onClick={() => onNavigate("dashboard")}
        >
          <span className="sidebar-icon">▦</span>
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          className={`sidebar-link ${activeSection === "assets" ? "active" : ""}`}
          onClick={() => onNavigate("assets")}
        >
          <span className="sidebar-icon">▣</span>
          <span>Assets</span>
        </button>

        {isAdmin && (
          <div className="sidebar-menu-group">
            <button
              type="button"
              className={`sidebar-link staff-menu-trigger ${
                isStaffSection ? "active" : ""
              }`}
              onClick={() =>
                setManuallyOpened((previous) =>
                  previous === true ? false : true
                )
              }
              aria-expanded={staffMenuOpen}
            >
              <span className="sidebar-icon">♙</span>
              <span className="sidebar-menu-title">
                Staff Management
              </span>
              <span className="sidebar-arrow">
                {staffMenuOpen ? "⌄" : "›"}
              </span>
            </button>

            {staffMenuOpen && (
              <div className="sidebar-submenu">
                {staffItems.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`sidebar-sublink ${
                      activeSection === item.id ? "active" : ""
                    }`}
                    onClick={() => onNavigate(item.id)}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {isAdmin && (
          <button
            type="button"
            className={`sidebar-link ${
              activeSection === "assign" ? "active" : ""
            }`}
            onClick={() => onNavigate("assign")}
          >
            <span className="sidebar-icon">⇄</span>
            <span>Assign Asset</span>
          </button>
        )}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-bottom-icon">✓</div>
        <div>
          <p>Administration</p>
          <small>Secure workspace</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
