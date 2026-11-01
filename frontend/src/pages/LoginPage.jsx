function LoginPage({
  loginForm,
  setLoginForm,
  handleLogin,
  loginLoading,
  error,
  success,
}) {
  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand-mark">IT</div>
        <h1>IT Asset Tracker</h1>
        <p className="muted">
          Sign in to manage organizational assets.
        </p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleLogin} className="form-stack">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            type="text"
            autoComplete="username"
            value={loginForm.username}
            onChange={(event) =>
              setLoginForm({ ...loginForm, username: event.target.value })
            }
            placeholder="Enter your username"
            required
          />

          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={loginForm.password}
            onChange={(event) =>
              setLoginForm({ ...loginForm, password: event.target.value })
            }
            placeholder="Enter your password"
            required
          />

          <button
            className="primary-button"
            type="submit"
            disabled={loginLoading}
          >
            {loginLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default LoginPage;