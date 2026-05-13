const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @keyframes slideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes heroFade { 0%,100%{opacity:1} 45%{opacity:0} 55%{opacity:0} }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    .glass { background: rgba(255,255,255,0.65); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.75); }
    .glass-dark { background: rgba(20,60,20,0.75); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.12); }
    .card-hover { transition: all 0.28s cubic-bezier(.16,1,.3,1); }
    .card-hover:hover { transform: translateY(-6px); box-shadow: 0 24px 60px rgba(30,100,30,0.18); }
    .btn-primary { background: linear-gradient(135deg, #2e7d32, #43a047); color: #fff; border: none; padding: 11px 26px; border-radius: 50px; font-family: inherit; font-weight: 700; font-size: 14px; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 16px rgba(46,125,50,0.35); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(46,125,50,0.45); }
    .btn-primary:active { transform: scale(0.97); }
    .btn-outline { background: transparent; color: #2e7d32; border: 1.5px solid #2e7d32; padding: 9px 22px; border-radius: 50px; font-family: inherit; font-weight: 700; font-size: 14px; cursor: pointer; transition: all 0.2s; }
    .btn-outline:hover { background: #2e7d32; color: #fff; }
    input, select { font-family: inherit; }
    ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #a5d6a7; border-radius: 99px; }
    .nav-link { cursor: pointer; font-weight: 600; font-size: 15px; color: #2d5016; transition: color 0.2s; padding: 6px 4px; border-bottom: 2px solid transparent; }
    .nav-link:hover { color: #2e7d32; }
    .nav-link.active { color: #2e7d32; border-bottom-color: #2e7d32; }
    .hero-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: opacity 1.2s ease; }
    .skeleton { background: linear-gradient(90deg, #e8f5e9 25%, #c8e6c9 50%, #e8f5e9 75%); background-size: 200%; animation: shimmer 1.4s infinite; }
    @keyframes shimmer { 0%{background-position:200%} 100%{background-position:-200%} }
    .qty-btn { width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid #2e7d32; background: transparent; color: #2e7d32; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; font-weight: 700; }
    .qty-btn:hover { background: #2e7d32; color: #fff; }
    .search-input { padding: 11px 18px 11px 44px; border-radius: 50px; border: 1.5px solid rgba(46,125,50,0.3); background: rgba(255,255,255,0.85); font-size: 14px; outline: none; width: 100%; max-width: 360px; transition: border 0.2s, box-shadow 0.2s; }
    .search-input:focus { border-color: #2e7d32; box-shadow: 0 0 0 3px rgba(46,125,50,0.12); }
    .cat-pill { padding: 8px 20px; border-radius: 50px; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s; border: 1.5px solid transparent; }
    .cat-pill.active { background: #2e7d32; color: #fff; box-shadow: 0 4px 14px rgba(46,125,50,0.3); }
    .cat-pill.inactive { background: rgba(255,255,255,0.7); color: #2d5016; border-color: rgba(46,125,50,0.2); }
    .cat-pill.inactive:hover { border-color: #2e7d32; color: #2e7d32; }
    @media (max-width: 700px) {
      .hide-mobile { display: none !important; }
      .hero-content h1 { font-size: 2rem !important; }
      .shop-grid { grid-template-columns: repeat(2,1fr) !important; }
    }
  `}</style>
);

export default GlobalStyles;
