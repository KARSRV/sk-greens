import { useState, useEffect, useRef } from "react";

import GlobalStyles from "./components/GlobalStyles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import AuthPage from "./pages/AuthPage";

import { PRODUCTS, CATEGORIES } from "./data/constants";

export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [toasts, setToasts] = useState([]);
  const [heroIdx, setHeroIdx] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const toastId = useRef(0);

  // Restore session from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("skgreens_user");
    if (saved) setUser(JSON.parse(saved));
    const savedCart = localStorage.getItem("skgreens_cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Persist cart
  useEffect(() => {
    localStorage.setItem("skgreens_cart", JSON.stringify(cart));
  }, [cart]);

  // Hero slideshow
  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % 3), 4500);
    return () => clearInterval(t);
  }, []);

  const addToast = (msg) => {
    const id = ++toastId.current;
    setToasts((p) => [...p, { id, msg }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 2800);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...prev, { ...product, qty: 1 }];
    });
    addToast(`${product.name} added to cart`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i,
      ),
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
    addToast("Item removed from cart");
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filtered = PRODUCTS.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const logout = () => {
    setUser(null);
    localStorage.removeItem("skgreens_user");
    addToast("Logged out successfully");
    setPage("home");
  };

  const nav = (pg) => {
    setPage(pg);
    setMobileMenu(false);
    window.scrollTo(0, 0);
  };

  return (
    <div
      style={{
        fontFamily: "'Nunito', 'Segoe UI', sans-serif",
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 50%, #e0f2f1 100%)",
        color: "#1a2e1a",
      }}
    >
      <GlobalStyles />

      <Navbar
        page={page}
        nav={nav}
        cartCount={cartCount}
        user={user}
        logout={logout}
        setAuthMode={setAuthMode}
        setMobileMenu={setMobileMenu}
      />

      {page === "home" && (
        <HomePage nav={nav} addToCart={addToCart} heroIdx={heroIdx} />
      )}
      {page === "shop" && (
        <ShopPage
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          filtered={filtered}
          addToCart={addToCart}
          cart={cart}
        />
      )}
      {page === "cart" && (
        <CartPage
          cart={cart}
          updateQty={updateQty}
          removeItem={removeItem}
          cartTotal={cartTotal}
          nav={nav}
          user={user}
          addToast={addToast}
        />
      )}
      {page === "auth" && (
        <AuthPage
          authMode={authMode}
          setAuthMode={setAuthMode}
          setUser={setUser}
          nav={nav}
          addToast={addToast}
        />
      )}

      <Toast toasts={toasts} />
      <Footer />
    </div>
  );
}
