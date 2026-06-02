// import { useState, useEffect } from "react";
// import { T } from "../lib/constants";
// import { Ico } from "./Icons";
// import logo from "../assets/logo.jpeg";

// export default function Navbar({
//   cart,
//   nav,
//   brand,
//   onSearch,
//   suggestions,
//   onSuggestionClick,
// }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [searchVal, setSearchVal] = useState("");
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const cnt = cart.reduce((s, i) => s + i.qty, 0);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     const onResize = () => {
//       if (window.innerWidth > 760) setMenuOpen(false);
//     };
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   // Close suggestions when clicking outside
//   useEffect(() => {
//     const handler = () => setShowSuggestions(false);
//     document.addEventListener("click", handler);
//     return () => document.removeEventListener("click", handler);
//   }, []);

//   const navBg = scrolled
//     ? `rgba(88,15,38,0.97)`
//     : `linear-gradient(180deg, rgba(30,13,20,0.72) 0%, transparent 100%)`;

//   const links = [
//     { label: "Home", pg: "home" },
//     { label: "Contact Us", pg: "contact" },
//   ];

//   return (
//     <>
//       <nav
//         style={{
//           background: navBg,
//           backdropFilter: scrolled ? "blur(16px)" : "none",
//           color: "#fff",
//           padding: "0 12px",
//           height: 66,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           position: "fixed",
//           top: 0,
//           left: 0,
//           right: 0,
//           zIndex: 300,
//           transition: "background 0.4s ease, box-shadow 0.4s ease",
//           boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
//         }}
//       >
//         {/* Gold bottom line */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: 0,
//             left: 0,
//             right: 0,
//             height: 1,
//             background: scrolled
//               ? `linear-gradient(90deg,transparent,${T.g},transparent)`
//               : "transparent",
//             transition: "background 0.4s",
//           }}
//         />

//         {/* ── Brand / Logo ─────────────────────────────── */}
//         <div
//           onClick={() => {
//             nav("home");
//             setMenuOpen(false);
//           }}
//           style={{
//             cursor: "pointer",
//             zIndex: 1,
//             display: "flex",
//             alignItems: "center",
//             gap: 8,
//             flexShrink: 0,
//           }}
//         >
//           <div
//             style={{
//               width: 42,
//               height: 42,
//               borderRadius: 10,
//               flexShrink: 0,
//               background: `linear-gradient(135deg,${T.g},${T.gs})`,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               boxShadow: `0 2px 10px ${T.g}60`,
//               overflow: "hidden",
//             }}
//           >
//             <img
//               src={logo}
//               alt="Dania Collection"
//               style={{ width: 42, height: 42, objectFit: "cover" }}
//             />
//           </div>
//           <div style={{ minWidth: 0 }}>
//             <div
//               style={{
//                 fontFamily: "Playfair Display,serif",
//                 fontSize: 17,
//                 fontWeight: 700,
//                 letterSpacing: 0.3,
//                 lineHeight: 1.1,
//                 color: "#fff",
//                 whiteSpace: "nowrap",
//                 overflow: "hidden",
//                 textOverflow: "ellipsis",
//               }}
//             >
//               {brand}
//             </div>
//             <div
//               style={{
//                 fontSize: 8,
//                 letterSpacing: 3,
//                 opacity: 0.7,
//                 textTransform: "uppercase",
//                 color: T.gl,
//                 fontWeight: 500,
//               }}
//             >
//               Premium Fashion
//             </div>
//           </div>
//         </div>

//         {/* ── Desktop nav links — centered ─────────────── */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: 28,
//             position: "absolute",
//             left: "50%",
//             transform: "translateX(-50%)",
//           }}
//           className="desktop-nav"
//         >
//           {links.map((l) => (
//             <span
//               key={l.label}
//               onClick={() => nav(l.pg)}
//               className="nav-link-hover"
//               style={{
//                 fontSize: 13,
//                 fontWeight: 500,
//                 letterSpacing: 1.5,
//                 textTransform: "uppercase",
//                 cursor: "pointer",
//                 color: "rgba(255,255,255,0.88)",
//               }}
//             >
//               {l.label}
//             </span>
//           ))}
//         </div>

//         {/* ── Right side ───────────────────────────────── */}
//         <div
//           style={{
//             position: "relative",
//             display: "flex",
//             alignItems: "center",
//             gap: 6,
//           }}
//         >
//           {/* Search — desktop only */}
//           <div
//             className="desktop-only"
//             style={{ position: "relative" }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <input
//               value={searchVal}
//               onChange={(e) => {
//                 setSearchVal(e.target.value);
//                 onSearch(e.target.value);
//                 setShowSuggestions(true);
//               }}
//               placeholder="Search products..."
//               style={{
//                 padding: "7px 14px",
//                 borderRadius: 50,
//                 border: "none",
//                 outline: "none",
//                 width: 180,
//                 fontSize: 13,
//                 fontFamily: "Jost,sans-serif",
//               }}
//             />
//             {/* Suggestions */}
//             {showSuggestions && suggestions?.length > 0 && searchVal && (
//               <div
//                 style={{
//                   position: "absolute",
//                   top: "110%",
//                   left: 0,
//                   width: "100%",
//                   background: "#fff",
//                   borderRadius: 12,
//                   overflow: "hidden",
//                   boxShadow: "0 8px 24px rgba(0,0,0,.15)",
//                   zIndex: 999,
//                 }}
//               >
//                 {suggestions.map((p) => (
//                   <div
//                     key={p.id}
//                     onClick={() => {
//                       setSearchVal(p.name);
//                       setShowSuggestions(false);
//                       onSuggestionClick(p);
//                     }}
//                     style={{
//                       padding: "10px 14px",
//                       cursor: "pointer",
//                       color: "#222",
//                       borderBottom: "1px solid #eee",
//                       fontSize: 13,
//                     }}
//                   >
//                     {p.name}
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Admin gear — desktop only */}
//           <button
//             className="desktop-only"
//             onClick={() => nav("admin")}
//             style={{
//               background: "rgba(255,255,255,0.1)",
//               border: "none",
//               color: "rgba(255,255,255,0.85)",
//               cursor: "pointer",
//               padding: "7px 9px",
//               borderRadius: 9,
//               display: "flex",
//               alignItems: "center",
//               transition: "background 0.2s",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
//             }
//           >
//             <Ico.Gear s={17} />
//           </button>

//           {/* Cart — always visible */}
//           <button
//             onClick={() => nav("cart")}
//             className="btn-bounce"
//             style={{
//               background:
//                 cnt > 0
//                   ? `linear-gradient(135deg,${T.g},${T.gs})`
//                   : "rgba(255,255,255,0.15)",
//               border: `1px solid ${cnt > 0 ? T.g : "rgba(255,255,255,0.2)"}`,
//               color: "#fff",
//               cursor: "pointer",
//               padding: "7px 12px",
//               borderRadius: 50,
//               display: "flex",
//               alignItems: "center",
//               gap: 6,
//               fontWeight: 600,
//               fontSize: 13,
//               transition: "all 0.25s",
//             }}
//           >
//             <Ico.Cart s={19} />
//             {cnt > 0 ? (
//               <span
//                 style={{
//                   background: "#fff",
//                   color: T.p,
//                   borderRadius: "50%",
//                   width: 19,
//                   height: 19,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   fontSize: 11,
//                   fontWeight: 800,
//                 }}
//               >
//                 {cnt}
//               </span>
//             ) : (
//               <span
//                 className="desktop-only"
//                 style={{ fontSize: 12.5, letterSpacing: 0.5 }}
//               >
//                 Cart
//               </span>
//             )}
//           </button>

//           {/* Hamburger — mobile only */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="hamburger-btn"
//             style={{
//               background: "rgba(255,255,255,0.1)",
//               border: "none",
//               color: "#fff",
//               cursor: "pointer",
//               padding: "7px 9px",
//               borderRadius: 9,
//               display: "none",
//               flexDirection: "column",
//               gap: 4,
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             {[0, 1, 2].map((i) => (
//               <span
//                 key={i}
//                 style={{
//                   display: "block",
//                   width: 19,
//                   height: 2,
//                   background: "#fff",
//                   borderRadius: 2,
//                   transition: "all 0.3s",
//                   transform:
//                     menuOpen && i === 0
//                       ? "rotate(45deg) translate(4px,4px)"
//                       : menuOpen && i === 2
//                         ? "rotate(-45deg) translate(4px,-4px)"
//                         : "none",
//                   opacity: menuOpen && i === 1 ? 0 : 1,
//                 }}
//               />
//             ))}
//           </button>
//         </div>
//       </nav>

//       {/* ── Mobile menu ───────────────────────────────── */}
//       <div
//         style={{
//           position: "fixed",
//           top: 66,
//           left: 0,
//           right: 0,
//           zIndex: 299,
//           background: `rgba(88,15,38,0.97)`,
//           backdropFilter: "blur(16px)",
//           maxHeight: menuOpen ? 400 : 0,
//           overflow: "hidden",
//           transition: "max-height 0.38s cubic-bezier(0.4,0,0.2,1)",
//           boxShadow: menuOpen ? "0 8px 30px rgba(0,0,0,0.3)" : "none",
//         }}
//       >
//         <div
//           style={{
//             padding: "14px 20px",
//             display: "flex",
//             flexDirection: "column",
//             gap: 2,
//           }}
//         >
//           {/* Search inside mobile menu */}
//           <div
//             style={{ paddingBottom: 8 }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <input
//               value={searchVal}
//               onChange={(e) => {
//                 setSearchVal(e.target.value);
//                 onSearch(e.target.value);
//               }}
//               placeholder="🔍 Search products..."
//               style={{
//                 width: "100%",
//                 padding: "11px 16px",
//                 borderRadius: 50,
//                 border: "none",
//                 outline: "none",
//                 fontSize: 14,
//                 fontFamily: "Jost,sans-serif",
//                 boxSizing: "border-box",
//               }}
//             />
//           </div>

//           {links.map((l) => (
//             <button
//               key={l.label}
//               onClick={() => {
//                 nav(l.pg);
//                 setMenuOpen(false);
//               }}
//               style={{
//                 background: "transparent",
//                 border: "none",
//                 color: "rgba(255,255,255,0.88)",
//                 cursor: "pointer",
//                 padding: "13px 0",
//                 fontSize: 15,
//                 fontWeight: 600,
//                 letterSpacing: 1.5,
//                 textTransform: "uppercase",
//                 textAlign: "left",
//                 fontFamily: "Jost,sans-serif",
//                 borderBottom: "1px solid rgba(255,255,255,0.1)",
//               }}
//             >
//               {l.label}
//             </button>
//           ))}

//           <button
//             onClick={() => {
//               nav("cart");
//               setMenuOpen(false);
//             }}
//             style={{
//               background: "transparent",
//               border: "none",
//               color: "rgba(255,255,255,0.88)",
//               cursor: "pointer",
//               padding: "13px 0",
//               fontSize: 15,
//               fontWeight: 600,
//               letterSpacing: 1.5,
//               textTransform: "uppercase",
//               textAlign: "left",
//               fontFamily: "Jost,sans-serif",
//               borderBottom: "1px solid rgba(255,255,255,0.1)",
//             }}
//           >
//             🛒 Cart {cnt > 0 ? `(${cnt})` : ""}
//           </button>

//           <button
//             onClick={() => {
//               nav("admin");
//               setMenuOpen(false);
//             }}
//             style={{
//               background: "transparent",
//               border: "none",
//               color: "rgba(255,255,255,0.88)",
//               cursor: "pointer",
//               padding: "13px 0",
//               fontSize: 15,
//               fontWeight: 600,
//               letterSpacing: 1.5,
//               textTransform: "uppercase",
//               textAlign: "left",
//               fontFamily: "Jost,sans-serif",
//               borderBottom: "1px solid rgba(255,255,255,0.1)",
//             }}
//           >
//             ⚙️ Admin
//           </button>

//           <div style={{ paddingTop: 10, display: "flex", gap: 8 }}>
//             <div
//               style={{
//                 width: 8,
//                 height: 8,
//                 borderRadius: "50%",
//                 background: T.g,
//                 marginTop: 4,
//                 flexShrink: 0,
//               }}
//             />
//             <span style={{ fontSize: 11.5, color: T.gl, opacity: 0.8 }}>
//               Premium Pakistani Fashion
//             </span>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @media (max-width: 760px) {
//           .desktop-nav  { display: none !important; }
//           .desktop-only { display: none !important; }
//           .hamburger-btn { display: flex !important; }
//         }
//       `}</style>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { T } from "../lib/constants";
import { Ico } from "./Icons";
import logo from "../assets/logo.jpeg";

export default function Navbar({
  cart,
  nav,
  brand,
  onSearch,
  suggestions,
  onSuggestionClick,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const cnt = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handler = () => setShowSuggestions(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const navBg = scrolled
    ? `rgba(88,15,38,0.97)`
    : `linear-gradient(180deg, rgba(30,13,20,0.72) 0%, transparent 100%)`;

  const links = [
    { label: "Home", pg: "home" },
    { label: "Contact Us", pg: "contact" },
  ];

  return (
    <>
      <nav
        style={{
          background: navBg,
          backdropFilter: scrolled ? "blur(16px)" : "none",
          color: "#fff",
          padding: "0 12px",
          height: 66,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 300,
          transition: "background 0.4s ease, box-shadow 0.4s ease",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
        }}
      >
        {/* Gold bottom line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            background: scrolled
              ? `linear-gradient(90deg,transparent,${T.g},transparent)`
              : "transparent",
            transition: "background 0.4s",
          }}
        />

        {/* ── Brand / Logo ─────────────────────────────── */}
        <div
          onClick={() => {
            nav("home");
            setMenuOpen(false);
          }}
          style={{
            cursor: "pointer",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              flexShrink: 0,
              background: `linear-gradient(135deg,${T.g},${T.gs})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 2px 10px ${T.g}60`,
              overflow: "hidden",
            }}
          >
            <img
              src={logo}
              alt="Dania Collection"
              style={{ width: 42, height: 42, objectFit: "cover" }}
            />
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: "Playfair Display,serif",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 0.3,
                lineHeight: 1.1,
                color: "#fff",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {brand}
            </div>
            <div
              style={{
                fontSize: 8,
                letterSpacing: 3,
                opacity: 0.7,
                textTransform: "uppercase",
                color: T.gl,
                fontWeight: 500,
              }}
            >
              Premium Fashion
            </div>
          </div>
        </div>

        {/* ── Desktop nav links — centered ─────────────── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <span
              key={l.label}
              onClick={() => nav(l.pg)}
              className="nav-link-hover"
              style={{
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                cursor: "pointer",
                color: "rgba(255,255,255,0.88)",
              }}
            >
              {l.label}
            </span>
          ))}
        </div>

        {/* ── Right side ───────────────────────────────── */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {/* Search — desktop only */}
          <div
            className="desktop-only"
            style={{ position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                onSearch(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search products..."
              style={{
                padding: "7px 14px",
                borderRadius: 50,
                border: "none",
                outline: "none",
                width: 180,
                fontSize: 13,
                fontFamily: "Jost,sans-serif",
              }}
            />
            {/* Suggestions */}
            {showSuggestions && suggestions?.length > 0 && searchVal && (
              <div
                style={{
                  position: "absolute",
                  top: "110%",
                  left: 0,
                  width: "100%",
                  background: "#fff",
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 8px 24px rgba(0,0,0,.15)",
                  zIndex: 999,
                }}
              >
                {suggestions.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSearchVal(p.name);
                      setShowSuggestions(false);
                      onSuggestionClick(p);
                    }}
                    style={{
                      padding: "10px 14px",
                      cursor: "pointer",
                      color: "#222",
                      borderBottom: "1px solid #eee",
                      fontSize: 13,
                    }}
                  >
                    {p.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Admin gear — desktop only */}
          <button
            className="desktop-only"
            onClick={() => nav("admin")}
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "rgba(255,255,255,0.85)",
              cursor: "pointer",
              padding: "7px 9px",
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
            }
          >
            <Ico.Gear s={17} />
          </button>

          {/* Cart — always visible */}
          <button
            onClick={() => nav("cart")}
            className="btn-bounce"
            style={{
              background:
                cnt > 0
                  ? `linear-gradient(135deg,${T.g},${T.gs})`
                  : "rgba(255,255,255,0.15)",
              border: `1px solid ${cnt > 0 ? T.g : "rgba(255,255,255,0.2)"}`,
              color: "#fff",
              cursor: "pointer",
              padding: "7px 12px",
              borderRadius: 50,
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontWeight: 600,
              fontSize: 13,
              transition: "all 0.25s",
            }}
          >
            <Ico.Cart s={19} />
            {cnt > 0 ? (
              <span
                style={{
                  background: "#fff",
                  color: T.p,
                  borderRadius: "50%",
                  width: 19,
                  height: 19,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                {cnt}
              </span>
            ) : (
              <span
                className="desktop-only"
                style={{ fontSize: 12.5, letterSpacing: 0.5 }}
              >
                Cart
              </span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger-btn"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              padding: "7px 9px",
              borderRadius: 9,
              display: "none",
              flexDirection: "column",
              gap: 4,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 19,
                  height: 2,
                  background: "#fff",
                  borderRadius: 2,
                  transition: "all 0.3s",
                  transform:
                    menuOpen && i === 0
                      ? "rotate(45deg) translate(4px,4px)"
                      : menuOpen && i === 2
                        ? "rotate(-45deg) translate(4px,-4px)"
                        : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ───────────────────────────────── */}
      <div
        style={{
          position: "fixed",
          top: 66,
          left: 0,
          right: 0,
          zIndex: 299,
          background: `rgba(88,15,38,0.97)`,
          backdropFilter: "blur(16px)",
          maxHeight: menuOpen ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.38s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: menuOpen ? "0 8px 30px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div
          style={{
            padding: "14px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* Search inside mobile menu */}
          <div
            style={{ paddingBottom: 8 }}
            onClick={(e) => e.stopPropagation()}
          >
            <input
              value={searchVal}
              onChange={(e) => {
                setSearchVal(e.target.value);
                onSearch(e.target.value);
              }}
              placeholder="🔍 Search products..."
              style={{
                width: "100%",
                padding: "11px 16px",
                borderRadius: 50,
                border: "none",
                outline: "none",
                fontSize: 14,
                fontFamily: "Jost,sans-serif",
                boxSizing: "border-box",
              }}
            />
          </div>

          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => {
                nav(l.pg);
                setMenuOpen(false);
              }}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255,255,255,0.88)",
                cursor: "pointer",
                padding: "13px 0",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                textAlign: "left",
                fontFamily: "Jost,sans-serif",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {l.label}
            </button>
          ))}

          <button
            onClick={() => {
              nav("cart");
              setMenuOpen(false);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(255,255,255,0.88)",
              cursor: "pointer",
              padding: "13px 0",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              textAlign: "left",
              fontFamily: "Jost,sans-serif",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            🛒 Cart {cnt > 0 ? `(${cnt})` : ""}
          </button>

          <button
            onClick={() => {
              nav("admin");
              setMenuOpen(false);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(255,255,255,0.88)",
              cursor: "pointer",
              padding: "13px 0",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              textAlign: "left",
              fontFamily: "Jost,sans-serif",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            ⚙️ Admin
          </button>

          <div style={{ paddingTop: 10, display: "flex", gap: 8 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: T.g,
                marginTop: 4,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: 11.5, color: T.gl, opacity: 0.8 }}>
              Premium Pakistani Fashion
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .desktop-nav  { display: none !important; }
          .desktop-only { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
