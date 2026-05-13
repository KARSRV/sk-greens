import { useState } from "react";

const inputStyle = (err) => ({
  width: "100%",
  padding: "12px 16px",
  borderRadius: 12,
  border: `1.5px solid ${err ? "#e53935" : "rgba(46,125,50,0.25)"}`,
  background: "rgba(255,255,255,0.85)",
  fontSize: 14,
  outline: "none",
  fontFamily: "inherit",
  transition: "border 0.2s",
});

function Field({ label, error, children }) {
  return (
    <div>
      <label
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: "#2d5016",
          display: "block",
          marginBottom: 6,
        }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p style={{ color: "#e53935", fontSize: 12, marginTop: 4 }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

function AuthPage({ authMode, setAuthMode, setUser, nav, addToast }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (authMode === "signup" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      e.email = "Valid email required";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (authMode === "signup" && form.password !== form.confirm)
      e.confirm = "Passwords don't match";
    return e;
  };

  const submit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(() => {
      const userData = {
        name: authMode === "signup" ? form.name : form.email.split("@")[0],
        email: form.email,
      };
      setUser(userData);
      localStorage.setItem("skgreens_user", JSON.stringify(userData));
      addToast(
        `Welcome${authMode === "signup" ? ", " + userData.name : " back"}! 🌿`,
      );
      setLoading(false);
      nav("home");
    }, 900);
  };

  const f = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
    >
      <div
        className="glass"
        style={{
          borderRadius: 28,
          padding: "48px 40px",
          width: "100%",
          maxWidth: 440,
          animation: "slideUp 0.4s ease",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🥬</div>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "2rem",
              color: "#1b5e20",
              marginBottom: 6,
            }}
          >
            {authMode === "login" ? "Welcome Back" : "Join SK Greens"}
          </h2>
          <p style={{ color: "#7a9a7a", fontSize: 14 }}>
            {authMode === "login"
              ? "Sign in to your account"
              : "Create your fresh account"}
          </p>
        </div>

        {/* Auth Mode Toggle */}
        <div
          style={{
            display: "flex",
            gap: 0,
            background: "rgba(46,125,50,0.08)",
            borderRadius: 50,
            padding: 4,
            marginBottom: 28,
          }}
        >
          {["login", "signup"].map((m) => (
            <button
              key={m}
              onClick={() => {
                setAuthMode(m);
                setErrors({});
              }}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 50,
                border: "none",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
                transition: "all 0.2s",
                background: authMode === m ? "#2e7d32" : "transparent",
                color: authMode === m ? "#fff" : "#5a7a5a",
              }}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>

        {/* Form Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {authMode === "signup" && (
            <Field label="Full Name" error={errors.name}>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => f("name", e.target.value)}
                style={inputStyle(errors.name)}
              />
            </Field>
          )}
          <Field label="Email Address" error={errors.email}>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => f("email", e.target.value)}
              style={inputStyle(errors.email)}
            />
          </Field>
          <Field label="Password" error={errors.password}>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => f("password", e.target.value)}
              style={inputStyle(errors.password)}
            />
          </Field>
          {authMode === "signup" && (
            <Field label="Confirm Password" error={errors.confirm}>
              <input
                type="password"
                placeholder="••••••••"
                value={form.confirm}
                onChange={(e) => f("confirm", e.target.value)}
                style={inputStyle(errors.confirm)}
              />
            </Field>
          )}
        </div>

        <button
          className="btn-primary"
          style={{
            width: "100%",
            padding: 16,
            fontSize: 16,
            marginTop: 24,
            opacity: loading ? 0.75 : 1,
          }}
          onClick={submit}
          disabled={loading}
        >
          {loading
            ? "Please wait..."
            : authMode === "login"
              ? "Sign In →"
              : "Create Account →"}
        </button>

        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "#9e9e9e",
            marginTop: 20,
          }}
        >
          {authMode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <span
            style={{ color: "#2e7d32", fontWeight: 700, cursor: "pointer" }}
            onClick={() => {
              setAuthMode(authMode === "login" ? "signup" : "login");
              setErrors({});
            }}
          >
            {authMode === "login" ? "Sign up" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
