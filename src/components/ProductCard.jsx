import { useState } from "react";

function ProductCard({ product, addToCart }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className="glass card-hover"
      style={{
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.8)",
      }}
    >
      <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
        {!loaded && (
          <div
            className="skeleton"
            style={{ position: "absolute", inset: 0 }}
          />
        )}
        <img
          src={product.img}
          alt={product.name}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s",
            display: loaded ? "block" : "none",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.07)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        />
        {product.badge && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "rgba(46,125,50,0.9)",
              color: "#fff",
              padding: "4px 12px",
              borderRadius: 50,
              fontSize: 11,
              fontWeight: 700,
              backdropFilter: "blur(8px)",
            }}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div style={{ padding: "18px 18px 20px" }}>
        <div
          style={{
            fontSize: 11,
            color: "#66bb6a",
            fontWeight: 700,
            letterSpacing: 1,
            marginBottom: 4,
          }}
        >
          {product.category.toUpperCase()}
        </div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 16,
            color: "#1a2e1a",
            marginBottom: 10,
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#2e7d32",
              }}
            >
              ₹{product.price}
            </span>
            <span style={{ fontSize: 12, color: "#9e9e9e", marginLeft: 4 }}>
              /unit
            </span>
          </div>
          <button
            className="btn-primary"
            style={{ padding: "9px 18px", fontSize: 13 }}
            onClick={() => addToCart(product)}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
