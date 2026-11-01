function Header({ user, handleLogout }) {
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <div className="brand-mark small">IT</div>

        <div>
          <h1>IT Asset Tracker</h1>
          <p>Asset management dashboard</p>
        </div>
      </div>

      <div className="user-area">
        <div className="user-info">
          <strong>{user.username}</strong>
          <span>{user.role || "User"}</span>
        </div>

        <button className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;