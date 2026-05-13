import ProductCard from "../components/ProductCard";
import { PRODUCTS, HERO_IMAGES } from "../data/constants";

function HomePage({ nav, addToCart, heroIdx }) {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          height: "88vh",
          minHeight: 500,
          overflow: "hidden",
        }}
      >
        {HERO_IMAGES.map((src, i) => (
          <img
            key={i}
            className="hero-img"
            src={src}
            alt=""
            style={{ opacity: i === heroIdx ? 1 : 0 }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(0,40,0,0.72) 0%, rgba(0,80,20,0.45) 60%, rgba(0,0,0,0.2) 100%)",
          }}
        />
        <div
          className="hero-content"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "0 8vw",
          }}
        >
          <span
            style={{
              background: "rgba(165,214,167,0.25)",
              color: "#a5d6a7",
              padding: "6px 18px",
              borderRadius: 50,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              border: "1px solid rgba(165,214,167,0.4)",
              marginBottom: 20,
              backdropFilter: "blur(8px)",
            }}
          >
            🌿 FARM FRESH · BENGALURU
          </span>
          <h1
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 800,
              fontSize: "3.8rem",
              color: "#fff",
              lineHeight: 1.1,
              marginBottom: 20,
              maxWidth: 640,
            }}
          >
            Fresh Groceries
            <br />
            <span style={{ color: "#a5d6a7" }}>Delivered to Your</span>
            <br />
            Doorstep
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 18,
              marginBottom: 36,
              maxWidth: 480,
              lineHeight: 1.6,
            }}
          >
            Premium quality fruits, vegetables & daily essentials — handpicked
            and delivered fresh daily.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button
              className="btn-primary"
              style={{ padding: "14px 36px", fontSize: 16 }}
              onClick={() => nav("shop")}
            >
              Shop Now →
            </button>
            <button
              className="btn-outline"
              style={{
                padding: "14px 32px",
                fontSize: 16,
                color: "#fff",
                borderColor: "rgba(255,255,255,0.6)",
              }}
              onClick={() => nav("shop")}
            >
              Browse Categories
            </button>
          </div>
          <div
            style={{
              display: "flex",
              gap: 32,
              marginTop: 48,
              flexWrap: "wrap",
            }}
          >
            {[
              ["1000+", "Products"],
              ["30 min", "Delivery"],
              ["100%", "Organic"],
              ["4.9★", "Rating"],
            ].map(([v, l]) => (
              <div key={l}>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: 28,
                    fontWeight: 800,
                    color: "#a5d6a7",
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.65)",
                    fontWeight: 600,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Hero dots */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
          }}
        >
          {HERO_IMAGES.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === heroIdx ? 28 : 8,
                height: 8,
                borderRadius: 99,
                background:
                  i === heroIdx ? "#a5d6a7" : "rgba(255,255,255,0.35)",
                transition: "all 0.4s",
              }}
            />
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ maxWidth: 1200, margin: "64px auto 0", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "2.2rem",
              color: "#1b5e20",
              marginBottom: 10,
            }}
          >
            Shop by Category
          </h2>
          <p style={{ color: "#5a7a5a", fontSize: 16 }}>
            Everything you need, all in one place
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px,1fr))",
            gap: 20,
          }}
        >
          {[
            ["Fruits", "🍎", "#fff3e0"],
            ["Vegetables", "🥦", "#e8f5e9"],
            ["Dairy", "🥛", "#e3f2fd"],
            ["Bakery", "🍞", "#fce4ec"],
            ["Snacks", "🍿", "#f3e5f5"],
            ["Meat", "🥩", "#fbe9e7"],
          ].map(([cat, icon, bg]) => (
            <div
              key={cat}
              className="glass card-hover"
              style={{
                borderRadius: 20,
                padding: "28px 16px",
                textAlign: "center",
                cursor: "pointer",
                background: bg,
                border: "1.5px solid rgba(255,255,255,0.8)",
              }}
              onClick={() => nav("shop")}
            >
              <div
                style={{
                  fontSize: 44,
                  marginBottom: 10,
                  animation: "float 3s ease-in-out infinite",
                }}
              >
                {icon}
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#2d5016" }}>
                {cat}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ maxWidth: 1200, margin: "72px auto 0", padding: "0 24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 36,
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "2.2rem",
                color: "#1b5e20",
              }}
            >
              Featured Products
            </h2>
            <p style={{ color: "#5a7a5a", fontSize: 15, marginTop: 4 }}>
              Handpicked freshness for you
            </p>
          </div>
          <button className="btn-outline" onClick={() => nav("shop")}>
            View All →
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 24,
          }}
        >
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </div>

      {/* Promo Banner */}
      <div style={{ maxWidth: 1200, margin: "72px auto 0", padding: "0 24px" }}>
        <div
          style={{
            borderRadius: 28,
            overflow: "hidden",
            position: "relative",
            background: "linear-gradient(135deg,#1b5e20,#2e7d32,#43a047)",
            padding: "56px 60px",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "40%",
              opacity: 0.15,
              background:
                "url(https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600) center/cover",
            }}
          />
          <div style={{ position: "relative" }}>
            <p
              style={{
                color: "#a5d6a7",
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: 13,
                marginBottom: 12,
              }}
            >
              🎁 SPECIAL OFFER
            </p>
            <h3
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "2.2rem",
                color: "#fff",
                marginBottom: 14,
              }}
            >
              Get 20% Off Your
              <br />
              First Order
            </h3>
            <p
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 15,
                marginBottom: 28,
              }}
            >
              Use code <strong style={{ color: "#a5d6a7" }}>SKFRESH20</strong>{" "}
              at checkout
            </p>
            <button
              className="btn-primary"
              style={{
                background: "#fff",
                color: "#2e7d32",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                padding: "13px 32px",
                fontSize: 15,
              }}
              onClick={() => nav("shop")}
            >
              Claim Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
