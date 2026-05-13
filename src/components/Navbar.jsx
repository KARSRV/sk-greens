function Navbar({
  page,
  nav,
  cartCount,
  user,
  logout,
  setAuthMode,
  setMobileMenu,
}) {
  return (
    <nav
      className="glass"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        padding: "14px 0",
        boxShadow: "0 2px 20px rgba(30,80,30,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
          onClick={() => nav("home")}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "linear-gradient(135deg,#2e7d32,#66bb6a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            🥬
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                fontSize: 20,
                color: "#1b5e20",
                lineHeight: 1,
              }}
            >
              SK GREENS
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#66bb6a",
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              FRESH MARKET
            </div>
          </div>
        </div>

        {/* Nav links */}
        <div className="hide-mobile" style={{ display: "flex", gap: 32 }}>
          {["home", "shop", "cart"].map((p) => (
            <span
              key={p}
              className={`nav-link${page === p ? " active" : ""}`}
              onClick={() => nav(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
              {p === "cart" && cartCount > 0 && (
                <span
                  style={{
                    marginLeft: 6,
                    background: "#e53935",
                    color: "#fff",
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 800,
                    padding: "1px 7px",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            className="glass"
            style={{
              border: "none",
              width: 42,
              height: 42,
              borderRadius: 12,
              cursor: "pointer",
              fontSize: 18,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => nav("cart")}
          >
            🛒
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  background: "#e53935",
                  color: "#fff",
                  borderRadius: 99,
                  fontSize: 10,
                  fontWeight: 800,
                  padding: "0 5px",
                  minWidth: 18,
                  height: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 50,
                  background: "linear-gradient(135deg,#2e7d32,#a5d6a7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 15,
                }}
              >
                {user.name[0].toUpperCase()}
              </div>
              <button
                className="btn-outline"
                style={{ padding: "7px 16px", fontSize: 13 }}
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              className="btn-primary"
              style={{ padding: "9px 20px" }}
              onClick={() => {
                setAuthMode("login");
                nav("auth");
              }}
            >
              Login
            </button>
          )}

          <button
            className="hide-desktop"
            style={{
              display: "none",
              background: "none",
              border: "none",
              fontSize: 22,
              cursor: "pointer",
            }}
            onClick={() => setMobileMenu((m) => !m)}
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
