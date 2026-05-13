function Toast({ toasts }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: "rgba(30,80,40,0.97)",
            color: "#fff",
            padding: "13px 22px",
            borderRadius: 14,
            fontSize: 14,
            fontWeight: 500,
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            animation: "slideUp 0.35s cubic-bezier(.16,1,.3,1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(12px)",
            minWidth: 220,
          }}
        >
          <span style={{ fontSize: 18 }}>✓</span> {t.msg}
        </div>
      ))}
    </div>
  );
}

export default Toast;
