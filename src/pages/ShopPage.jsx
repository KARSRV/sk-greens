import ProductCard from "../components/ProductCard";
import { CATEGORIES } from "../data/constants";

function ShopPage({
  search,
  setSearch,
  category,
  setCategory,
  filtered,
  addToCart,
  cart,
}) {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: 40 }}>
        <h1
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "2.5rem",
            color: "#1b5e20",
            marginBottom: 8,
          }}
        >
          Fresh Market
        </h1>
        <p style={{ color: "#5a7a5a" }}>
          Discover our full range of fresh produce and groceries
        </p>
      </div>

      {/* Search & Filter */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          marginBottom: 36,
          alignItems: "center",
        }}
      >
        <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 380 }}>
          <span
            style={{
              position: "absolute",
              left: 16,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 16,
              opacity: 0.5,
            }}
          >
            🔍
          </span>
          <input
            className="search-input"
            style={{ width: "100%" }}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`cat-pill ${category === c ? "active" : "inactive"}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p style={{ color: "#7a9a7a", fontSize: 14, marginBottom: 24 }}>
        {filtered.length} products found
      </p>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
          <h3 style={{ color: "#2e7d32", marginBottom: 8 }}>
            No products found
          </h3>
          <p style={{ color: "#9e9e9e" }}>
            Try adjusting your search or category filter
          </p>
        </div>
      ) : (
        <div
          className="shop-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
            gap: 24,
          }}
        >
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShopPage;
