// import { useState, useMemo, useCallback, useRef } from "react";
// import { T, CATS, SHOWCASE_CATS } from "../lib/constants";
// import { useMobile } from "../lib/utils";
// import { useDebounce } from "../lib/useDebounce";
// import { Ico } from "../components/Icons";
// import ProductCard from "../components/ProductCard";
// import FilterPanel from "../components/FilterPanel";

// export default function HomePage({
//   products,
//   loading,
//   onClick,
//   onAdd,
//   onQuickView,
// }) {
//   const [q, setQ] = useState("");
//   const [showF, setShowF] = useState(false);
//   const [filters, setFilters] = useState({
//     cat: "All",
//     sort: "newest",
//     sizes: [],
//     pMin: 0,
//     pMax: 999999,
//   });
//   const mobile = useMobile();
//   const debouncedQ = useDebounce(q, 280);
//   const gridRef = useRef(null);

//   const maxP = useMemo(
//     () => Math.max(50000, ...products.map((p) => p.price || 0)),
//     [products],
//   );

//   const sorted = useMemo(() => {
//     return [...products]
//       .filter((p) => {
//         if (
//           debouncedQ &&
//           !p.name?.toLowerCase().includes(debouncedQ.toLowerCase()) &&
//           !p.description?.toLowerCase().includes(debouncedQ.toLowerCase())
//         )
//           return false;
//         if (filters.cat !== "All" && p.category !== filters.cat) return false;
//         if (p.price < filters.pMin || p.price > filters.pMax) return false;
//         if (
//           filters.sizes.length &&
//           !filters.sizes.some((s) => p.sizes?.includes(s))
//         )
//           return false;
//         return true;
//       })
//       .sort((a, b) => {
//         if (filters.sort === "newest")
//           return new Date(b._ts || 0) - new Date(a._ts || 0);
//         if (filters.sort === "oldest")
//           return new Date(a._ts || 0) - new Date(b._ts || 0);
//         if (filters.sort === "price-asc") return a.price - b.price;
//         if (filters.sort === "price-desc") return b.price - a.price;
//         if (filters.sort === "trending")
//           return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
//         return 0;
//       });
//   }, [products, debouncedQ, filters]);

//   const activeCnt = useMemo(
//     () =>
//       (filters.cat !== "All" ? 1 : 0) +
//       (filters.sort !== "newest" ? 1 : 0) +
//       filters.sizes.length +
//       (filters.pMin > 0 || filters.pMax < maxP ? 1 : 0),
//     [filters, maxP],
//   );

//   const handleClick = useCallback(onClick, [onClick]);
//   const handleAdd = useCallback(onAdd, [onAdd]);
//   const handleQV = useCallback(onQuickView, [onQuickView]);
//   const handleFilter = useCallback(
//     (f) => setFilters({ ...f, pMax: f.pMax || maxP }),
//     [maxP],
//   );

//   const scrollToGrid = () =>
//     gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

//   return (
//     <div>
//       {/* ══ HERO ══════════════════════════════════════════════ */}
//       <div
//         style={{
//           position: "relative",
//           minHeight: "100vh",
//           background: `linear-gradient(150deg, #0D0508 0%, #1E0D14 30%, #580F26 65%, #7B1535 100%)`,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           overflow: "hidden",
//           paddingTop: 68,
//         }}
//       >
//         {/* Animated background rings */}
//         {[600, 450, 300, 160].map((d, i) => (
//           <div
//             key={i}
//             style={{
//               position: "absolute",
//               borderRadius: "50%",
//               border: `1px solid rgba(196,145,58,${0.04 + i * 0.03})`,
//               width: d,
//               height: d,
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%,-50%)",
//               animation: `float ${5 + i}s ease-in-out infinite`,
//               animationDelay: `${i * 0.8}s`,
//               pointerEvents: "none",
//             }}
//           />
//         ))}

//         {/* Gold radial glow */}
//         <div
//           style={{
//             position: "absolute",
//             top: "30%",
//             right: "15%",
//             width: 400,
//             height: 400,
//             background:
//               "radial-gradient(circle, rgba(196,145,58,0.18) 0%, transparent 70%)",
//             pointerEvents: "none",
//           }}
//         />
//         <div
//           style={{
//             position: "absolute",
//             bottom: "20%",
//             left: "10%",
//             width: 300,
//             height: 300,
//             background:
//               "radial-gradient(circle, rgba(123,21,53,0.3) 0%, transparent 70%)",
//             pointerEvents: "none",
//           }}
//         />

//         {/* Diagonal line accents */}
//         <svg
//           style={{
//             position: "absolute",
//             inset: 0,
//             width: "100%",
//             height: "100%",
//             opacity: 0.06,
//             pointerEvents: "none",
//           }}
//           preserveAspectRatio="none"
//         >
//           {[-200, -100, 0, 100, 200, 300, 400].map((x, i) => (
//             <line
//               key={i}
//               x1={x}
//               y1="0"
//               x2={x + 600}
//               y2="1000"
//               stroke={T.g}
//               strokeWidth="1"
//             />
//           ))}
//         </svg>

//         {/* Hero content */}
//         <div
//           style={{
//             position: "relative",
//             zIndex: 2,
//             textAlign: "center",
//             padding: mobile ? "30px 24px" : "40px 40px",
//             maxWidth: 760,
//           }}
//         >
//           {/* Tag */}
//           <div
//             className="fade-up"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 8,
//               background: "rgba(196,145,58,0.15)",
//               border: `1px solid rgba(196,145,58,0.35)`,
//               borderRadius: 50,
//               padding: "6px 18px",
//               marginBottom: 28,
//               backdropFilter: "blur(8px)",
//             }}
//           >
//             <Ico.Star s={11} />
//             <span
//               style={{
//                 fontSize: 10.5,
//                 letterSpacing: 3.5,
//                 fontWeight: 700,
//                 color: T.gl,
//                 textTransform: "uppercase",
//               }}
//             >
//               New Collection 2025
//             </span>
//           </div>

//           {/* Main heading */}
//           <h1
//             className="fade-up-1"
//             style={{
//               fontFamily: "Playfair Display,serif",
//               fontSize: mobile ? 42 : 72,
//               fontWeight: 700,
//               color: "#fff",
//               lineHeight: 1.1,
//               letterSpacing: -0.5,
//               marginBottom: 10,
//             }}
//           >
//             Elegant in
//             <br />
//             <span
//               style={{
//                 fontStyle: "italic",
//                 background: `linear-gradient(135deg, ${T.gl}, ${T.g}, #fff)`,
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//               }}
//             >
//               Every Stitch
//             </span>
//           </h1>

//           {/* Subheading */}
//           <p
//             className="fade-up-2"
//             style={{
//               fontFamily: "Cormorant Garamond,serif",
//               fontSize: mobile ? 17 : 22,
//               color: "rgba(255,255,255,0.72)",
//               lineHeight: 1.7,
//               marginBottom: 40,
//               fontWeight: 300,
//               letterSpacing: 0.3,
//             }}
//           >
//             Discover timeless fashion crafted for the modern Pakistani woman.
//             <br />
//             Premium fabrics. Exclusive designs. Nationwide delivery.
//           </p>

//           {/* Gold divider */}
//           <div
//             className="fade-up-3"
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 16,
//               marginBottom: 40,
//             }}
//           >
//             <div
//               style={{
//                 height: 1,
//                 width: 60,
//                 background: `linear-gradient(90deg,transparent,${T.g})`,
//               }}
//             />
//             <Ico.Star s={13} />
//             <div
//               style={{
//                 height: 1,
//                 width: 60,
//                 background: `linear-gradient(90deg,${T.g},transparent)`,
//               }}
//             />
//           </div>

//           {/* CTA buttons */}
//           <div
//             className="fade-up-4"
//             style={{
//               display: "flex",
//               gap: 14,
//               justifyContent: "center",
//               flexWrap: "wrap",
//             }}
//           >
//             <button
//               onClick={scrollToGrid}
//               className="btn-bounce"
//               style={{
//                 padding: mobile ? "14px 32px" : "16px 44px",
//                 borderRadius: 50,
//                 border: "none",
//                 background: `linear-gradient(135deg,${T.g},${T.gs})`,
//                 color: "#fff",
//                 fontSize: 15,
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 fontFamily: "Jost,sans-serif",
//                 letterSpacing: 0.8,
//                 boxShadow: `0 6px 24px rgba(196,145,58,0.4)`,
//                 animation: "goldPulse 2.5s ease-in-out infinite",
//               }}
//             >
//               Shop Now ✦
//             </button>
//             <button
//               onClick={scrollToGrid}
//               className="btn-bounce"
//               style={{
//                 padding: mobile ? "14px 32px" : "16px 44px",
//                 borderRadius: 50,
//                 border: "1.5px solid rgba(255,255,255,0.35)",
//                 background: "rgba(255,255,255,0.08)",
//                 color: "#fff",
//                 fontSize: 15,
//                 fontWeight: 600,
//                 cursor: "pointer",
//                 fontFamily: "Jost,sans-serif",
//                 letterSpacing: 0.8,
//                 backdropFilter: "blur(8px)",
//                 transition: "all 0.25s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.background = "rgba(255,255,255,0.16)";
//                 e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.background = "rgba(255,255,255,0.08)";
//                 e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
//               }}
//             >
//               New Arrivals
//             </button>
//           </div>

//           {/* Stats strip */}
//           <div
//             className="fade-up-4"
//             style={{
//               display: "flex",
//               gap: mobile ? 20 : 48,
//               justifyContent: "center",
//               marginTop: 52,
//               paddingTop: 32,
//               borderTop: "1px solid rgba(255,255,255,0.1)",
//               flexWrap: "wrap",
//             }}
//           >
//             {[
//               { n: products.length + "+", l: "Products" },
//               { n: "100%", l: "Authentic" },
//               { n: "3–5", l: "Day Delivery" },
//             ].map(({ n, l }) => (
//               <div key={l} style={{ textAlign: "center" }}>
//                 <div
//                   style={{
//                     fontFamily: "Playfair Display,serif",
//                     fontSize: mobile ? 26 : 34,
//                     fontWeight: 700,
//                     color: T.gl,
//                     lineHeight: 1,
//                   }}
//                 >
//                   {n}
//                 </div>
//                 <div
//                   style={{
//                     fontSize: 11,
//                     letterSpacing: 2,
//                     color: "rgba(255,255,255,0.5)",
//                     textTransform: "uppercase",
//                     marginTop: 4,
//                   }}
//                 >
//                   {l}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bottom wave */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: -1,
//             left: 0,
//             right: 0,
//             height: 50,
//           }}
//         >
//           <svg
//             viewBox="0 0 1200 50"
//             preserveAspectRatio="none"
//             style={{ width: "100%", height: "100%", display: "block" }}
//           >
//             <path
//               d="M0,50 C200,10 400,40 600,20 C800,0 1000,35 1200,50 L1200,50 L0,50 Z"
//               fill="#FDF6EE"
//             />
//           </svg>
//         </div>
//       </div>

//       {/* ══ CATEGORY CARDS ════════════════════════════════════ */}
//       <div
//         style={{
//           padding: mobile ? "32px 16px" : "48px 28px",
//           background: T.cream,
//         }}
//       >
//         <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//           <div style={{ textAlign: "center", marginBottom: 32 }}>
//             <div
//               style={{
//                 fontSize: 10.5,
//                 letterSpacing: 3.5,
//                 color: T.g,
//                 fontWeight: 700,
//                 textTransform: "uppercase",
//                 marginBottom: 10,
//               }}
//             >
//               ✦ Browse by Style ✦
//             </div>
//             <h2
//               style={{
//                 fontFamily: "Playfair Display,serif",
//                 fontSize: mobile ? 26 : 36,
//                 color: T.dark,
//                 margin: 0,
//               }}
//             >
//               Shop by Category
//             </h2>
//           </div>

//           <div
//             style={{
//               display: "flex",
//               gap: mobile ? 12 : 16,
//               overflowX: "auto",
//               paddingBottom: 8,
//               scrollSnapType: "x mandatory",
//             }}
//           >
//             {SHOWCASE_CATS.map((cat) => (
//               <div
//                 key={cat.label}
//                 className="cat-card"
//                 onClick={() => setFilters((f) => ({ ...f, cat: cat.label }))}
//                 style={{
//                   flexShrink: 0,
//                   width: mobile ? 130 : 168,
//                   borderRadius: 20,
//                   overflow: "hidden",
//                   scrollSnapAlign: "start",
//                   boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
//                 }}
//               >
//                 {/* Gradient card */}
//                 <div
//                   style={{
//                     background: cat.gradient,
//                     height: mobile ? 130 : 160,
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     position: "relative",
//                     overflow: "hidden",
//                   }}
//                 >
//                   {/* Decorative ring */}
//                   <div
//                     style={{
//                       position: "absolute",
//                       width: 160,
//                       height: 160,
//                       borderRadius: "50%",
//                       border: "1px solid rgba(255,255,255,0.12)",
//                       top: "-20%",
//                       right: "-20%",
//                     }}
//                   />
//                   <div
//                     style={{
//                       fontSize: mobile ? 34 : 42,
//                       marginBottom: 6,
//                       filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))",
//                     }}
//                   >
//                     {cat.emoji}
//                   </div>
//                 </div>
//                 <div
//                   style={{
//                     background: T.white,
//                     padding: "13px 14px 14px",
//                     textAlign: "center",
//                   }}
//                 >
//                   <div
//                     style={{
//                       fontFamily: "Playfair Display,serif",
//                       fontWeight: 600,
//                       color: T.dark,
//                       fontSize: 13.5,
//                       lineHeight: 1.3,
//                     }}
//                   >
//                     {cat.label}
//                   </div>
//                   <div
//                     style={{
//                       fontSize: 11,
//                       color: T.g,
//                       marginTop: 3,
//                       fontWeight: 600,
//                     }}
//                   >
//                     Explore →
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ══ SEARCH + FILTER BAR ═══════════════════════════════ */}
//       <div
//         ref={gridRef}
//         style={{
//           padding: "0 20px",
//           background: T.cream,
//           paddingTop: 16,
//         }}
//       >
//         <div style={{ maxWidth: 940, margin: "0 auto" }}>
//           {/* Section heading */}
//           <div style={{ textAlign: "center", marginBottom: 20 }}>
//             <div
//               style={{
//                 fontSize: 10,
//                 letterSpacing: 3.5,
//                 color: T.g,
//                 fontWeight: 700,
//                 textTransform: "uppercase",
//                 marginBottom: 8,
//               }}
//             >
//               ✦ Our Collection ✦
//             </div>
//             <h2
//               style={{
//                 fontFamily: "Playfair Display,serif",
//                 fontSize: mobile ? 22 : 30,
//                 color: T.dark,
//                 margin: 0,
//               }}
//             >
//               {filters.cat === "All" ? "All Products" : filters.cat}
//             </h2>
//           </div>

//           <div style={{ display: "flex", gap: 10 }}>
//             <div
//               style={{
//                 flex: 1,
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 9,
//                 background: T.white,
//                 borderRadius: 50,
//                 border: `1.5px solid ${T.brd}`,
//                 padding: "10px 20px",
//                 boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
//               }}
//             >
//               <span style={{ color: T.muted, flexShrink: 0 }}>
//                 <Ico.Search s={17} />
//               </span>
//               <input
//                 value={q}
//                 onChange={(e) => setQ(e.target.value)}
//                 placeholder="Search suits, fabrics, designs…"
//                 style={{
//                   flex: 1,
//                   border: "none",
//                   outline: "none",
//                   background: "transparent",
//                   fontSize: 14,
//                   color: T.dark,
//                   fontFamily: "Jost,sans-serif",
//                 }}
//               />
//               {q && (
//                 <button
//                   onClick={() => setQ("")}
//                   style={{
//                     background: "none",
//                     border: "none",
//                     cursor: "pointer",
//                     color: T.muted,
//                     display: "flex",
//                   }}
//                 >
//                   <Ico.X s={15} />
//                 </button>
//               )}
//             </div>
//             <button
//               onClick={() => setShowF(!showF)}
//               className="btn-bounce"
//               style={{
//                 background: activeCnt ? T.p : T.white,
//                 color: activeCnt ? "#fff" : T.dark,
//                 border: `1.5px solid ${activeCnt ? T.p : T.brd}`,
//                 borderRadius: 50,
//                 padding: "10px 22px",
//                 cursor: "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 7,
//                 fontWeight: 600,
//                 fontSize: 14,
//                 fontFamily: "Jost,sans-serif",
//                 transition: "all 0.2s",
//                 boxShadow: activeCnt
//                   ? `0 3px 12px ${T.p}50`
//                   : "0 2px 10px rgba(30,13,20,0.06)",
//               }}
//             >
//               <Ico.Filter s={17} /> Filter
//               {activeCnt > 0 ? ` (${activeCnt})` : ""}
//             </button>
//           </div>

//           {showF && (
//             <FilterPanel
//               filters={{
//                 ...filters,
//                 pMax: filters.pMax > maxP ? maxP : filters.pMax,
//               }}
//               maxP={maxP}
//               onChange={handleFilter}
//               onClose={() => setShowF(false)}
//             />
//           )}

//           {/* Category chips */}
//           <div
//             style={{
//               margin: "12px auto 0",
//               paddingBottom: 14,
//               display: "flex",
//               gap: 7,
//               overflowX: "auto",
//             }}
//           >
//             {CATS.slice(0, 7).map((c) => (
//               <button
//                 key={c}
//                 onClick={() => setFilters((f) => ({ ...f, cat: c }))}
//                 style={{
//                   background: filters.cat === c ? T.p : "transparent",
//                   color: filters.cat === c ? "#fff" : T.muted,
//                   border: `1px solid ${filters.cat === c ? T.p : T.brd}`,
//                   borderRadius: 50,
//                   padding: "5px 14px",
//                   fontSize: 12.5,
//                   cursor: "pointer",
//                   whiteSpace: "nowrap",
//                   fontWeight: filters.cat === c ? 700 : 400,
//                   fontFamily: "Jost,sans-serif",
//                   transition: "all 0.18s",
//                 }}
//               >
//                 {c}
//               </button>
//             ))}
//             <span
//               style={{
//                 fontSize: 12,
//                 color: T.muted,
//                 alignSelf: "center",
//                 marginLeft: 4,
//                 flexShrink: 0,
//               }}
//             >
//               {sorted.length} item{sorted.length !== 1 ? "s" : ""}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* ══ PRODUCT GRID ══════════════════════════════════════ */}
//       <div
//         style={{
//           maxWidth: 1100,
//           margin: "0 auto",
//           padding: mobile ? "16px 14px 60px" : "22px 22px 80px",
//         }}
//       >
//         {loading ? (
//           <div style={{ textAlign: "center", padding: "90px 0" }}>
//             <div
//               style={{
//                 width: 46,
//                 height: 46,
//                 border: `4px solid ${T.brd}`,
//                 borderTop: `4px solid ${T.p}`,
//                 borderRadius: "50%",
//                 animation: "spin 0.85s linear infinite",
//                 margin: "0 auto 16px",
//               }}
//             />
//             <p style={{ color: T.muted, fontSize: 14 }}>Loading collection…</p>
//           </div>
//         ) : sorted.length === 0 ? (
//           <div
//             style={{ textAlign: "center", padding: "90px 0", color: T.muted }}
//           >
//             <div style={{ fontSize: 52, marginBottom: 14 }}>🌸</div>
//             <p
//               style={{
//                 fontSize: 19,
//                 fontFamily: "Playfair Display,serif",
//                 color: T.dark,
//                 marginBottom: 8,
//               }}
//             >
//               Nothing found
//             </p>
//             <p style={{ fontSize: 14 }}>
//               Try different filters or search terms
//             </p>
//           </div>
//         ) : (
//           <div
//             style={{ columnCount: mobile ? 2 : 3, columnGap: mobile ? 12 : 18 }}
//           >
//             {sorted.map((p, i) => (
//               <ProductCard
//                 key={p.id}
//                 product={p}
//                 onClick={handleClick}
//                 onAdd={handleAdd}
//                 onQuickView={handleQV}
//                 idx={i}
//               />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* ══ INSTAGRAM SHOWCASE STRIP ══════════════════════════ */}
//       {products.length > 0 && (
//         <div
//           style={{
//             background: `linear-gradient(135deg,${T.dark} 0%,#2A0F1C 100%)`,
//             padding: mobile ? "40px 20px" : "56px 28px",
//           }}
//         >
//           <div style={{ maxWidth: 1100, margin: "0 auto" }}>
//             <div style={{ textAlign: "center", marginBottom: 32 }}>
//               <div
//                 style={{
//                   fontSize: 10.5,
//                   letterSpacing: 3.5,
//                   color: T.g,
//                   fontWeight: 700,
//                   textTransform: "uppercase",
//                   marginBottom: 10,
//                 }}
//               >
//                 ✦ Fashion Lookbook ✦
//               </div>
//               <h2
//                 style={{
//                   fontFamily: "Playfair Display,serif",
//                   fontSize: mobile ? 24 : 34,
//                   color: "#fff",
//                   margin: "0 0 8px",
//                 }}
//               >
//                 Style Showcase
//               </h2>
//               <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
//                 Follow us on{" "}
//                 <a
//                   href="https://www.instagram.com/dania_collection.13"
//                   target="_blank"
//                   rel="noreferrer"
//                   style={{ color: T.gl, fontWeight: 700 }}
//                 >
//                   @dania_collection.13
//                 </a>
//               </p>
//             </div>

//             {/* Masonry-style showcase grid */}
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns: mobile ? "repeat(3,1fr)" : "repeat(5,1fr)",
//                 gap: mobile ? 6 : 10,
//               }}
//             >
//               {products.slice(0, mobile ? 6 : 10).map((p, i) => (
//                 <div
//                   key={p.id}
//                   onClick={() => handleQV(p)}
//                   style={{
//                     aspectRatio: i % 3 === 0 ? "3/4" : "1/1",
//                     borderRadius: mobile ? 10 : 14,
//                     overflow: "hidden",
//                     background: T.blush,
//                     cursor: "pointer",
//                     position: "relative",
//                     border: `2px solid transparent`,
//                     transition: "border-color 0.25s, transform 0.25s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.borderColor = T.g;
//                     e.currentTarget.style.transform = "scale(1.03)";
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.borderColor = "transparent";
//                     e.currentTarget.style.transform = "scale(1)";
//                   }}
//                 >
//                   {p.images?.[0] ? (
//                     <img
//                       src={p.images[0]}
//                       alt={p.name}
//                       style={{
//                         width: "100%",
//                         height: "100%",
//                         objectFit: "contain",
//                         background: T.blush,
//                       }}
//                     />
//                   ) : (
//                     <div
//                       style={{
//                         background: `linear-gradient(145deg,${T.blush},${T.rose})`,
//                         width: "100%",
//                         height: "100%",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         fontSize: 24,
//                       }}
//                     >
//                       🌸
//                     </div>
//                   )}
//                   {/* Hover overlay */}
//                   <div
//                     style={{
//                       position: "absolute",
//                       inset: 0,
//                       background: "rgba(123,21,53,0.6)",
//                       opacity: 0,
//                       transition: "opacity 0.25s",
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       borderRadius: "inherit",
//                     }}
//                     onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
//                     onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
//                   >
//                     <span
//                       style={{
//                         color: "#fff",
//                         fontSize: 12,
//                         fontWeight: 700,
//                         letterSpacing: 1,
//                         textAlign: "center",
//                         padding: "0 8px",
//                       }}
//                     >
//                       {p.name}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useMemo, useCallback, useRef } from "react";
import { T, CATS, SHOWCASE_CATS } from "../lib/constants";
import { useMobile } from "../lib/utils";
import { useDebounce } from "../lib/useDebounce";
import { Ico } from "../components/Icons";
import ProductCard from "../components/ProductCard";
import FilterPanel from "../components/FilterPanel";

export default function HomePage({
  products,
  loading,
  onClick,
  onAdd,
  onQuickView,
}) {
  const [q, setQ] = useState("");
  const [showF, setShowF] = useState(false);
  const [filters, setFilters] = useState({
    cat: "All",
    sort: "newest",
    sizes: [],
    pMin: 0,
    pMax: 999999,
  });
  const mobile = useMobile();
  const debouncedQ = useDebounce(q, 280);
  const gridRef = useRef(null);

  const maxP = useMemo(
    () => Math.max(50000, ...products.map((p) => p.price || 0)),
    [products],
  );

  const sorted = useMemo(() => {
    return [...products]
      .filter((p) => {
        if (
          debouncedQ &&
          !p.name?.toLowerCase().includes(debouncedQ.toLowerCase()) &&
          !p.description?.toLowerCase().includes(debouncedQ.toLowerCase())
        )
          return false;
        if (filters.cat !== "All" && p.category !== filters.cat) return false;
        if (p.price < filters.pMin || p.price > filters.pMax) return false;
        if (
          filters.sizes.length &&
          !filters.sizes.some((s) => p.sizes?.includes(s))
        )
          return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sort === "newest")
          return new Date(b._ts || 0) - new Date(a._ts || 0);
        if (filters.sort === "oldest")
          return new Date(a._ts || 0) - new Date(b._ts || 0);
        if (filters.sort === "price-asc") return a.price - b.price;
        if (filters.sort === "price-desc") return b.price - a.price;
        if (filters.sort === "trending")
          return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
        return 0;
      });
  }, [products, debouncedQ, filters]);

  const activeCnt = useMemo(
    () =>
      (filters.cat !== "All" ? 1 : 0) +
      (filters.sort !== "newest" ? 1 : 0) +
      filters.sizes.length +
      (filters.pMin > 0 || filters.pMax < maxP ? 1 : 0),
    [filters, maxP],
  );

  const handleClick = useCallback(onClick, [onClick]);
  const handleAdd = useCallback(onAdd, [onAdd]);
  const handleQV = useCallback(onQuickView, [onQuickView]);
  const handleFilter = useCallback(
    (f) => setFilters({ ...f, pMax: f.pMax || maxP }),
    [maxP],
  );

  const scrollToGrid = () =>
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div>
      {/* ══ HERO ══════════════════════════════════════════════ */}
      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          background: `linear-gradient(150deg, #0D0508 0%, #1E0D14 30%, #580F26 65%, #7B1535 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          paddingTop: 68,
        }}
      >
        {/* Animated background rings */}
        {[600, 450, 300, 160].map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              borderRadius: "50%",
              border: `1px solid rgba(196,145,58,${0.04 + i * 0.03})`,
              width: d,
              height: d,
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              animation: `float ${5 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Gold radial glow */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            right: "15%",
            width: 400,
            height: 400,
            background:
              "radial-gradient(circle, rgba(196,145,58,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "10%",
            width: 300,
            height: 300,
            background:
              "radial-gradient(circle, rgba(123,21,53,0.3) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Diagonal line accents */}
        <svg
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.06,
            pointerEvents: "none",
          }}
          preserveAspectRatio="none"
        >
          {[-200, -100, 0, 100, 200, 300, 400].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="0"
              x2={x + 600}
              y2="1000"
              stroke={T.g}
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            padding: mobile ? "30px 24px" : "40px 40px",
            maxWidth: 760,
          }}
        >
          {/* Tag */}
          <div
            className="fade-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(196,145,58,0.15)",
              border: `1px solid rgba(196,145,58,0.35)`,
              borderRadius: 50,
              padding: "6px 18px",
              marginBottom: 28,
              backdropFilter: "blur(8px)",
            }}
          >
            <Ico.Star s={11} />
            <span
              style={{
                fontSize: 10.5,
                letterSpacing: 3.5,
                fontWeight: 700,
                color: T.gl,
                textTransform: "uppercase",
              }}
            >
              New Collection 2025
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="fade-up-1"
            style={{
              fontFamily: "Playfair Display,serif",
              fontSize: mobile ? 42 : 72,
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.1,
              letterSpacing: -0.5,
              marginBottom: 10,
            }}
          >
            Elegant in
            <br />
            <span
              style={{
                fontStyle: "italic",
                background: `linear-gradient(135deg, ${T.gl}, ${T.g}, #fff)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Every Stitch
            </span>
          </h1>

          {/* Subheading */}
          <p
            className="fade-up-2"
            style={{
              fontFamily: "Cormorant Garamond,serif",
              fontSize: mobile ? 17 : 22,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7,
              marginBottom: 40,
              fontWeight: 300,
              letterSpacing: 0.3,
            }}
          >
            Discover timeless fashion crafted for the modern Pakistani woman.
            <br />
            Premium fabrics. Exclusive designs. Nationwide delivery.
          </p>

          {/* Gold divider */}
          <div
            className="fade-up-3"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginBottom: 40,
            }}
          >
            <div
              style={{
                height: 1,
                width: 60,
                background: `linear-gradient(90deg,transparent,${T.g})`,
              }}
            />
            <Ico.Star s={13} />
            <div
              style={{
                height: 1,
                width: 60,
                background: `linear-gradient(90deg,${T.g},transparent)`,
              }}
            />
          </div>

          {/* CTA buttons */}
          <div
            className="fade-up-4"
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={scrollToGrid}
              className="btn-bounce"
              style={{
                padding: mobile ? "14px 32px" : "16px 44px",
                borderRadius: 50,
                border: "none",
                background: `linear-gradient(135deg,${T.g},${T.gs})`,
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "Jost,sans-serif",
                letterSpacing: 0.8,
                boxShadow: `0 6px 24px rgba(196,145,58,0.4)`,
                animation: "goldPulse 2.5s ease-in-out infinite",
              }}
            >
              Shop Now ✦
            </button>
            <button
              onClick={scrollToGrid}
              className="btn-bounce"
              style={{
                padding: mobile ? "14px 32px" : "16px 44px",
                borderRadius: 50,
                border: "1.5px solid rgba(255,255,255,0.35)",
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Jost,sans-serif",
                letterSpacing: 0.8,
                backdropFilter: "blur(8px)",
                transition: "all 0.25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.16)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
              }}
            >
              New Arrivals
            </button>
          </div>

          {/* Stats strip */}
          <div
            className="fade-up-4"
            style={{
              display: "flex",
              gap: mobile ? 20 : 48,
              justifyContent: "center",
              marginTop: 52,
              paddingTop: 32,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              flexWrap: "wrap",
            }}
          >
            {[
              { n: products.length + "+", l: "Products" },
              { n: "100%", l: "Authentic" },
              { n: "3–5", l: "Day Delivery" },
            ].map(({ n, l }) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "Playfair Display,serif",
                    fontSize: mobile ? 26 : 34,
                    fontWeight: 700,
                    color: T.gl,
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: 2,
                    color: "rgba(255,255,255,0.5)",
                    textTransform: "uppercase",
                    marginTop: 4,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div
          style={{
            position: "absolute",
            bottom: -1,
            left: 0,
            right: 0,
            height: 50,
          }}
        >
          <svg
            viewBox="0 0 1200 50"
            preserveAspectRatio="none"
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            <path
              d="M0,50 C200,10 400,40 600,20 C800,0 1000,35 1200,50 L1200,50 L0,50 Z"
              fill="#FDF6EE"
            />
          </svg>
        </div>
      </div>

      {/* ══ CATEGORY CARDS ════════════════════════════════════ */}
      <div
        style={{
          padding: mobile ? "32px 16px" : "48px 28px",
          background: T.cream,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              style={{
                fontSize: 10.5,
                letterSpacing: 3.5,
                color: T.g,
                fontWeight: 700,
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              ✦ Browse by Style ✦
            </div>
            <h2
              style={{
                fontFamily: "Playfair Display,serif",
                fontSize: mobile ? 26 : 36,
                color: T.dark,
                margin: 0,
              }}
            >
              Shop by Category
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              gap: mobile ? 12 : 16,
              overflowX: "auto",
              paddingBottom: 8,
              scrollSnapType: "x mandatory",
            }}
          >
            {SHOWCASE_CATS.map((cat) => (
              <div
                key={cat.label}
                className="cat-card"
                onClick={() => setFilters((f) => ({ ...f, cat: cat.label }))}
                style={{
                  flexShrink: 0,
                  width: mobile ? 130 : 168,
                  borderRadius: 20,
                  overflow: "hidden",
                  scrollSnapAlign: "start",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
                }}
              >
                {/* Gradient card */}
                <div
                  style={{
                    background: cat.gradient,
                    height: mobile ? 130 : 160,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Decorative ring */}
                  <div
                    style={{
                      position: "absolute",
                      width: 160,
                      height: 160,
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.12)",
                      top: "-20%",
                      right: "-20%",
                    }}
                  />
                  <div
                    style={{
                      fontSize: mobile ? 34 : 42,
                      marginBottom: 6,
                      filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))",
                    }}
                  >
                    {cat.emoji}
                  </div>
                </div>
                <div
                  style={{
                    background: T.white,
                    padding: "13px 14px 14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "Playfair Display,serif",
                      fontWeight: 600,
                      color: T.dark,
                      fontSize: 13.5,
                      lineHeight: 1.3,
                    }}
                  >
                    {cat.label}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: T.g,
                      marginTop: 3,
                      fontWeight: 600,
                    }}
                  >
                    Explore →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SEARCH + FILTER BAR ═══════════════════════════════ */}
      <div
        ref={gridRef}
        style={{
          padding: "0 20px",
          background: T.cream,
          paddingTop: 16,
        }}
      >
        <div style={{ maxWidth: 940, margin: "0 auto" }}>
          {/* Section heading */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 3.5,
                color: T.g,
                fontWeight: 700,
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              ✦ Our Collection ✦
            </div>
            <h2
              style={{
                fontFamily: "Playfair Display,serif",
                fontSize: mobile ? 22 : 30,
                color: T.dark,
                margin: 0,
              }}
            >
              {filters.cat === "All" ? "All Products" : filters.cat}
            </h2>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 9,
                background: T.white,
                borderRadius: 50,
                border: `1.5px solid ${T.brd}`,
                padding: "10px 20px",
                boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
              }}
            >
              <span style={{ color: T.muted, flexShrink: 0 }}>
                <Ico.Search s={17} />
              </span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search suits, fabrics, designs…"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: 14,
                  color: T.dark,
                  fontFamily: "Jost,sans-serif",
                }}
              />
              {q && (
                <button
                  onClick={() => setQ("")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: T.muted,
                    display: "flex",
                  }}
                >
                  <Ico.X s={15} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowF(!showF)}
              className="btn-bounce"
              style={{
                background: activeCnt ? T.p : T.white,
                color: activeCnt ? "#fff" : T.dark,
                border: `1.5px solid ${activeCnt ? T.p : T.brd}`,
                borderRadius: 50,
                padding: "10px 22px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontWeight: 600,
                fontSize: 14,
                fontFamily: "Jost,sans-serif",
                transition: "all 0.2s",
                boxShadow: activeCnt
                  ? `0 3px 12px ${T.p}50`
                  : "0 2px 10px rgba(30,13,20,0.06)",
              }}
            >
              <Ico.Filter s={17} /> Filter
              {activeCnt > 0 ? ` (${activeCnt})` : ""}
            </button>
          </div>

          {showF && (
            <FilterPanel
              filters={{
                ...filters,
                pMax: filters.pMax > maxP ? maxP : filters.pMax,
              }}
              maxP={maxP}
              onChange={handleFilter}
              onClose={() => setShowF(false)}
            />
          )}

          {/* Category chips */}
          <div
            style={{
              margin: "12px auto 0",
              paddingBottom: 14,
              display: "flex",
              gap: 7,
              overflowX: "auto",
            }}
          >
            {CATS.slice(0, 7).map((c) => (
              <button
                key={c}
                onClick={() => setFilters((f) => ({ ...f, cat: c }))}
                style={{
                  background: filters.cat === c ? T.p : "transparent",
                  color: filters.cat === c ? "#fff" : T.muted,
                  border: `1px solid ${filters.cat === c ? T.p : T.brd}`,
                  borderRadius: 50,
                  padding: "5px 14px",
                  fontSize: 12.5,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontWeight: filters.cat === c ? 700 : 400,
                  fontFamily: "Jost,sans-serif",
                  transition: "all 0.18s",
                }}
              >
                {c}
              </button>
            ))}
            <span
              style={{
                fontSize: 12,
                color: T.muted,
                alignSelf: "center",
                marginLeft: 4,
                flexShrink: 0,
              }}
            >
              {sorted.length} item{sorted.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* ══ PRODUCT GRID ══════════════════════════════════════ */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: mobile ? "16px 14px 60px" : "22px 22px 80px",
        }}
      >
        {loading ? (
          <div style={{ textAlign: "center", padding: "90px 0" }}>
            <div
              style={{
                width: 46,
                height: 46,
                border: `4px solid ${T.brd}`,
                borderTop: `4px solid ${T.p}`,
                borderRadius: "50%",
                animation: "spin 0.85s linear infinite",
                margin: "0 auto 16px",
              }}
            />
            <p style={{ color: T.muted, fontSize: 14 }}>Loading collection…</p>
          </div>
        ) : sorted.length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "90px 0", color: T.muted }}
          >
            <div style={{ fontSize: 52, marginBottom: 14 }}>🌸</div>
            <p
              style={{
                fontSize: 19,
                fontFamily: "Playfair Display,serif",
                color: T.dark,
                marginBottom: 8,
              }}
            >
              Nothing found
            </p>
            <p style={{ fontSize: 14 }}>
              Try different filters or search terms
            </p>
          </div>
        ) : (
          <div
            style={{ columnCount: mobile ? 2 : 3, columnGap: mobile ? 12 : 18 }}
          >
            {sorted.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={handleClick}
                onAdd={handleAdd}
                onQuickView={handleQV}
                idx={i}
              />
            ))}
          </div>
        )}
      </div>

      {/* ══ INSTAGRAM SHOWCASE STRIP ══════════════════════════ */}
      {products.length > 0 && (
        <div
          style={{
            background: `linear-gradient(135deg,${T.dark} 0%,#2A0F1C 100%)`,
            padding: mobile ? "40px 20px" : "56px 28px",
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div
                style={{
                  fontSize: 10.5,
                  letterSpacing: 3.5,
                  color: T.g,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                ✦ Fashion Lookbook ✦
              </div>
              <h2
                style={{
                  fontFamily: "Playfair Display,serif",
                  fontSize: mobile ? 24 : 34,
                  color: "#fff",
                  margin: "0 0 8px",
                }}
              >
                Style Showcase
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
                Follow us on{" "}
                <a
                  href="https://www.instagram.com/dania_collection.13"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: T.gl, fontWeight: 700 }}
                >
                  @dania_collection.13
                </a>
              </p>
            </div>

            {/* Masonry-style showcase grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: mobile ? "repeat(3,1fr)" : "repeat(5,1fr)",
                gap: mobile ? 6 : 10,
              }}
            >
              {products.slice(0, mobile ? 6 : 10).map((p, i) => (
                <div
                  key={p.id}
                  onClick={() => handleQV(p)}
                  style={{
                    aspectRatio: i % 3 === 0 ? "3/4" : "1/1",
                    borderRadius: mobile ? 10 : 14,
                    overflow: "hidden",
                    background: T.blush,
                    cursor: "pointer",
                    position: "relative",
                    border: `2px solid transparent`,
                    transition: "border-color 0.25s, transform 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = T.g;
                    e.currentTarget.style.transform = "scale(1.03)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "transparent";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {p.images?.[0] ? (
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        background: T.blush,
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        background: `linear-gradient(145deg,${T.blush},${T.rose})`,
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 24,
                      }}
                    >
                      🌸
                    </div>
                  )}
                  {/* Hover overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(123,21,53,0.6)",
                      opacity: 0,
                      transition: "opacity 0.25s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "inherit",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
                  >
                    <span
                      style={{
                        color: "#fff",
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: 1,
                        textAlign: "center",
                        padding: "0 8px",
                      }}
                    >
                      {p.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
