function Footer() {
  return (
    <footer
      className="glass-dark"
      style={{
        marginTop: 80,
        padding: "48px 24px 32px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 28 }}>🥬</div>
        <div
          style={{
            fontFamily: "'Playfair Display',serif",
            fontWeight: 800,
            fontSize: 22,
            color: "#a5d6a7",
          }}
        >
          SK GREENS
        </div>
      </div>
      <p
        style={{
          color: "rgba(165,214,167,0.7)",
          fontSize: 14,
          marginBottom: 24,
        }}
      >
        Fresh Groceries Delivered to Your Doorstep · Bengaluru, India
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 32,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        {[
          "About Us",
          "Privacy Policy",
          "Terms of Service",
          "Contact",
          "FAQ",
        ].map((l) => (
          <span
            key={l}
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 13,
              cursor: "pointer",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#a5d6a7")}
            onMouseLeave={(e) =>
              (e.target.style.color = "rgba(255,255,255,0.55)")
            }
          >
            {l}
          </span>
        ))}
      </div>
      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>
        © 2025 SK Greens. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
