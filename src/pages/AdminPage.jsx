// import { useState, useEffect, useRef } from "react";
// import { T } from "../lib/constants";
// import { ch } from "../lib/constants";
// import { Ico } from "../components/Icons";
// import { INR } from "../lib/utils";
// import AddProduct from "../components/AddProduct";

// /**
//  * Google Sign-In protected admin panel.
//  * No SDK needed — uses Google Identity Services + Firebase Auth REST API.
//  */
// export default function AdminPage({
//   products,
//   api,
//   firebaseKey,
//   googleClientId,
//   adminEmail,
//   onRefresh,
//   toast,
//   onAuthChange,
//   onBack,
// }) {
//   const [authed, setAuthed] = useState(false);
//   const [loginErr, setLoginErr] = useState("");
//   const [loggingIn, setLoggingIn] = useState(false);
//   const [userInfo, setUserInfo] = useState(null);
//   const [view, setView] = useState("list");
//   const [editProduct, setEditProduct] = useState(null);
//   const [delId, setDelId] = useState(null);
//   const [confirmDel, setConfirmDel] = useState(null);
//   const [enquiries, setEnquiries] = useState([]);
//   const [loadingEnq, setLoadingEnq] = useState(false);
//   const btnRef = useRef(null);

//   // ── Load Google Identity Services script ──────────────────
//   useEffect(() => {
//     if (authed) return;
//     const existing = document.getElementById("gsi-script");
//     if (existing) {
//       initGoogle();
//       return;
//     }
//     const script = document.createElement("script");
//     script.id = "gsi-script";
//     script.src = "https://accounts.google.com/gsi/client";
//     script.async = true;
//     script.onload = initGoogle;
//     document.head.appendChild(script);
//   }, [authed]);

//   const initGoogle = () => {
//     if (!window.google || !btnRef.current) {
//       setTimeout(initGoogle, 200);
//       return;
//     }
//     window.google.accounts.id.initialize({
//       client_id: googleClientId,
//       callback: handleCredential,
//       auto_select: false,
//     });
//     window.google.accounts.id.renderButton(btnRef.current, {
//       theme: "outline",
//       size: "large",
//       shape: "pill",
//       text: "signin_with",
//       logo_alignment: "left",
//       width: 300,
//     });
//   };

//   // ── Exchange Google credential with Firebase Auth ─────────
//   const handleCredential = async (response) => {
//     setLoggingIn(true);
//     setLoginErr("");
//     try {
//       const res = await fetch(
//         `https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${firebaseKey}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             postBody: `id_token=${response.credential}&providerId=google.com`,
//             requestUri: window.location.origin,
//             returnIdpCredential: true,
//             returnSecureToken: true,
//           }),
//         },
//       );
//       const data = await res.json();
//       if (data.error) {
//         setLoginErr("Google sign-in failed. Please try again.");
//       } else if (data.email !== adminEmail) {
//         setLoginErr(`Access denied. Only the admin account can log in.`);
//         window.google?.accounts?.id?.disableAutoSelect();
//       } else {
//         setUserInfo({
//           name: data.displayName,
//           email: data.email,
//           photo: data.photoUrl,
//         });
//         setAuthed(true);
//         onAuthChange(true);
//       }
//     } catch {
//       setLoginErr("Network error. Please try again.");
//     }
//     setLoggingIn(false);
//   };

//   const handleLogout = () => {
//     window.google?.accounts?.id?.disableAutoSelect();
//     setAuthed(false);
//     onAuthChange(false);
//     setUserInfo(null);
//     setLoginErr("");
//     setView("list");
//   };

//   // ── Product actions ───────────────────────────────────────
//   const openEdit = (p) => {
//     setEditProduct(p);
//     setView("edit");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };
//   const askDelete = (id) => setConfirmDel(id);
//   const cancelDelete = () => setConfirmDel(null);

//   const handleDel = async (id) => {
//     setDelId(id);
//     setConfirmDel(null);
//     try {
//       await api.del("products", id);
//       await onRefresh();
//       toast("Product deleted");
//     } catch (e) {
//       toast("Error: " + e.message, "error");
//     }
//     setDelId(null);
//   };

//   const loadEnquiries = async () => {
//     setLoadingEnq(true);
//     try {
//       const list = await api.list("enquiries");
//       setEnquiries(
//         list.sort((a, b) =>
//           (b.createdAt || "").localeCompare(a.createdAt || ""),
//         ),
//       );
//     } catch (e) {
//       toast("Could not load enquiries: " + e.message, "error");
//     }
//     setLoadingEnq(false);
//   };

//   useEffect(() => {
//     if (authed && view === "enquiries") loadEnquiries();
//   }, [authed, view]);

//   // ── Login gate ────────────────────────────────────────────
//   if (!authed)
//     return (
//       <div style={{ maxWidth: 420, margin: "80px auto", padding: "0 16px" }}>
//         <div
//           style={{
//             background: T.white,
//             borderRadius: 26,
//             padding: "48px 36px",
//             boxShadow: "0 10px 40px rgba(30,13,20,0.13)",
//             border: `1px solid ${T.brd}`,
//             textAlign: "center",
//           }}
//         >
//           {/* Icon */}
//           <div
//             style={{
//               width: 68,
//               height: 68,
//               borderRadius: "50%",
//               background: `linear-gradient(135deg,${T.pd},${T.p})`,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               margin: "0 auto 20px",
//               color: "#fff",
//             }}
//           >
//             <Ico.Gear s={28} />
//           </div>

//           <h2
//             style={{
//               fontFamily: "Playfair Display,serif",
//               color: T.dark,
//               marginBottom: 6,
//               fontSize: 24,
//             }}
//           >
//             Admin Login
//           </h2>
//           <p
//             style={{
//               color: T.muted,
//               fontSize: 14,
//               marginBottom: 30,
//               lineHeight: 1.6,
//             }}
//           >
//             Sign in with your admin Google account to manage the store.
//           </p>

//           {/* Google Sign-In button rendered here */}
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               marginBottom: 16,
//             }}
//           >
//             {loggingIn ? (
//               <div
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 10,
//                   color: T.muted,
//                   fontSize: 14,
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 20,
//                     height: 20,
//                     border: `3px solid ${T.brd}`,
//                     borderTop: `3px solid ${T.p}`,
//                     borderRadius: "50%",
//                     animation: "spin 0.8s linear infinite",
//                   }}
//                 />
//                 Verifying…
//               </div>
//             ) : (
//               <div ref={btnRef} />
//             )}
//           </div>

//           {loginErr && (
//             <div
//               style={{
//                 background: "#FFF0F0",
//                 border: `1px solid ${T.err}40`,
//                 borderRadius: 12,
//                 padding: "12px 16px",
//                 color: T.err,
//                 fontSize: 13.5,
//                 marginBottom: 16,
//                 lineHeight: 1.5,
//               }}
//             >
//               ⚠ {loginErr}
//             </div>
//           )}

//           {/* Security note */}
//           <div
//             style={{
//               background: T.blush,
//               borderRadius: 12,
//               padding: "12px 16px",
//               display: "flex",
//               gap: 10,
//               alignItems: "flex-start",
//               textAlign: "left",
//               marginBottom: 16,
//             }}
//           >
//             <span style={{ fontSize: 16, flexShrink: 0 }}>🔒</span>
//             <p
//               style={{
//                 fontSize: 12.5,
//                 color: T.mid,
//                 margin: 0,
//                 lineHeight: 1.6,
//               }}
//             >
//               Only the authorised admin Google account can access this panel.
//               All other accounts will be rejected.
//             </p>
//           </div>

//           <button
//             onClick={onBack}
//             style={{
//               background: "none",
//               border: "none",
//               color: T.muted,
//               cursor: "pointer",
//               fontSize: 13,
//               fontFamily: "Jost,sans-serif",
//             }}
//           >
//             ← Back to Store
//           </button>
//         </div>
//       </div>
//     );

//   // ── Authenticated admin panel ─────────────────────────────
//   return (
//     <div
//       style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 10px 80px" }}
//     >
//       {/* Header */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           marginBottom: 20,
//           flexWrap: "wrap",
//           gap: 12,
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           {userInfo?.photo && (
//             <img
//               src={userInfo.photo}
//               alt={userInfo.name}
//               style={{
//                 width: 40,
//                 height: 40,
//                 borderRadius: "50%",
//                 border: `2px solid ${T.p}`,
//               }}
//             />
//           )}
//           <div>
//             <h1
//               style={{
//                 fontFamily: "Playfair Display,serif",
//                 color: T.dark,
//                 margin: "0 0 2px",
//                 fontSize: 22,
//               }}
//             >
//               Admin Panel
//             </h1>
//             <p style={{ color: T.muted, margin: 0, fontSize: 12 }}>
//               {userInfo?.email}
//             </p>
//           </div>
//         </div>

//         <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//           <button
//             onClick={onBack}
//             style={{
//               padding: "9px 18px",
//               borderRadius: 50,
//               border: `1.5px solid ${T.brd}`,
//               background: "transparent",
//               color: T.muted,
//               cursor: "pointer",
//               fontSize: 13,
//               fontFamily: "Jost,sans-serif",
//             }}
//           >
//             ← Store
//           </button>
//           <button
//             onClick={() => {
//               setEditProduct(null);
//               setView("list");
//             }}
//             style={{
//               padding: "9px 18px",
//               borderRadius: 50,
//               border: "none",
//               background:
//                 view === "list" || view === "add" || view === "edit"
//                   ? `linear-gradient(135deg,${T.pd},${T.p})`
//                   : T.brd,
//               color:
//                 view === "list" || view === "add" || view === "edit"
//                   ? "#fff"
//                   : T.muted,
//               fontWeight: 700,
//               cursor: "pointer",
//               fontSize: 13,
//               fontFamily: "Jost,sans-serif",
//             }}
//           >
//             📦 Products
//           </button>
//           <button
//             onClick={() => setView("enquiries")}
//             style={{
//               padding: "9px 18px",
//               borderRadius: 50,
//               border: "none",
//               background:
//                 view === "enquiries"
//                   ? `linear-gradient(135deg,${T.g},${T.gs})`
//                   : T.brd,
//               color: view === "enquiries" ? "#fff" : T.muted,
//               fontWeight: 700,
//               cursor: "pointer",
//               fontSize: 13,
//               fontFamily: "Jost,sans-serif",
//             }}
//           >
//             💌 Enquiries
//           </button>
//           {(view === "list" || view === "add" || view === "edit") && (
//             <button
//               onClick={() => {
//                 setEditProduct(null);
//                 setView((v) => (v === "add" ? "list" : "add"));
//               }}
//               className="btn-bounce"
//               style={{
//                 padding: "9px 22px",
//                 borderRadius: 50,
//                 border: "none",
//                 background:
//                   view === "add" || view === "edit"
//                     ? T.muted
//                     : `linear-gradient(135deg,#1A7A40,#27AE60)`,
//                 color: "#fff",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 fontSize: 13,
//                 fontFamily: "Jost,sans-serif",
//                 boxShadow:
//                   view === "add" || view === "edit"
//                     ? "none"
//                     : "0 4px 14px rgba(26,122,64,0.4)",
//               }}
//             >
//               {view === "add" || view === "edit"
//                 ? "← Back to List"
//                 : "+ Add Product"}
//             </button>
//           )}
//           <button
//             onClick={handleLogout}
//             style={{
//               padding: "9px 18px",
//               borderRadius: 50,
//               border: `1.5px solid ${T.err}60`,
//               background: "#FFF0F0",
//               color: T.err,
//               cursor: "pointer",
//               fontSize: 13,
//               fontFamily: "Jost,sans-serif",
//               fontWeight: 600,
//             }}
//           >
//             Sign Out
//           </button>
//         </div>
//       </div>

//       {/* Stats */}
//       {view === "list" && (
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
//             gap: 12,
//             marginBottom: 22,
//           }}
//         >
//           {[
//             { emoji: "📦", label: "Total Products", val: products.length },
//             {
//               emoji: "🔥",
//               label: "Trending",
//               val: products.filter((p) => p.trending).length,
//             },
//             {
//               emoji: "🏷️",
//               label: "Categories",
//               val: new Set(products.map((p) => p.category).filter(Boolean))
//                 .size,
//             },
//           ].map((st) => (
//             <div
//               key={st.label}
//               style={{
//                 background: T.white,
//                 borderRadius: 14,
//                 padding: "16px 18px",
//                 border: `1px solid ${T.brd}`,
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 12,
//                 boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
//               }}
//             >
//               <span style={{ fontSize: 26 }}>{st.emoji}</span>
//               <div>
//                 <div
//                   style={{
//                     fontSize: 24,
//                     fontWeight: 800,
//                     color: T.p,
//                     lineHeight: 1,
//                   }}
//                 >
//                   {st.val}
//                 </div>
//                 <div style={{ fontSize: 11.5, color: T.muted, marginTop: 2 }}>
//                   {st.label}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Add / Edit */}
//       {(view === "add" || view === "edit") && (
//         <AddProduct
//           api={api}
//           product={view === "edit" ? editProduct : undefined}
//           onDone={() => {
//             setView("list");
//             setEditProduct(null);
//           }}
//           onRefresh={onRefresh}
//           toast={toast}
//         />
//       )}

//       {/* Enquiries */}
//       {view === "enquiries" && (
//         <div>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               marginBottom: 16,
//             }}
//           >
//             <h2
//               style={{
//                 fontFamily: "Playfair Display,serif",
//                 color: T.dark,
//                 fontSize: 20,
//                 margin: 0,
//               }}
//             >
//               Customer Enquiries
//             </h2>
//             <button
//               onClick={loadEnquiries}
//               style={{
//                 padding: "8px 18px",
//                 borderRadius: 50,
//                 border: `1.5px solid ${T.brd}`,
//                 background: "transparent",
//                 color: T.muted,
//                 cursor: "pointer",
//                 fontSize: 13,
//                 fontFamily: "Jost,sans-serif",
//               }}
//             >
//               ↻ Refresh
//             </button>
//           </div>
//           {loadingEnq ? (
//             <div style={{ textAlign: "center", padding: "60px 0" }}>
//               <div
//                 style={{
//                   width: 40,
//                   height: 40,
//                   border: `4px solid ${T.brd}`,
//                   borderTop: `4px solid ${T.g}`,
//                   borderRadius: "50%",
//                   animation: "spin 0.85s linear infinite",
//                   margin: "0 auto",
//                 }}
//               />
//             </div>
//           ) : enquiries.length === 0 ? (
//             <div
//               style={{ textAlign: "center", padding: "60px 0", color: T.muted }}
//             >
//               <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
//               <p
//                 style={{
//                   fontFamily: "Playfair Display,serif",
//                   fontSize: 18,
//                   color: T.dark,
//                 }}
//               >
//                 No enquiries yet
//               </p>
//             </div>
//           ) : (
//             <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//               {enquiries.map((q) => (
//                 <div
//                   key={q.id}
//                   style={{
//                     background: T.white,
//                     borderRadius: 16,
//                     padding: "18px 20px",
//                     border: `1px solid ${T.brd}`,
//                     boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       flexWrap: "wrap",
//                       gap: 8,
//                       marginBottom: 10,
//                     }}
//                   >
//                     <div
//                       style={{ display: "flex", alignItems: "center", gap: 10 }}
//                     >
//                       <div
//                         style={{
//                           width: 40,
//                           height: 40,
//                           borderRadius: "50%",
//                           background: `linear-gradient(135deg,${T.g},${T.gs})`,
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           color: "#fff",
//                           fontWeight: 800,
//                           fontSize: 16,
//                         }}
//                       >
//                         {q.name?.[0]?.toUpperCase() || "?"}
//                       </div>
//                       <div>
//                         <div
//                           style={{
//                             fontWeight: 700,
//                             color: T.dark,
//                             fontSize: 15,
//                           }}
//                         >
//                           {q.name}
//                         </div>
//                         <div style={{ fontSize: 12, color: T.muted }}>
//                           {q.createdAt
//                             ? new Date(q.createdAt).toLocaleString()
//                             : ""}
//                         </div>
//                       </div>
//                     </div>
//                     <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                       {q.phone && (
//                         <a
//                           href={`tel:${q.phone}`}
//                           style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: 5,
//                             padding: "6px 14px",
//                             borderRadius: 50,
//                             background: `linear-gradient(135deg,#25D366,#128C7E)`,
//                             color: "#fff",
//                             textDecoration: "none",
//                             fontSize: 12.5,
//                             fontWeight: 700,
//                           }}
//                         >
//                           📞 {q.phone}
//                         </a>
//                       )}
//                       {q.phone && (
//                         <a
//                           href={`https://wa.me/${q.phone.replace(/[^0-9]/g, "")}`}
//                           target="_blank"
//                           rel="noreferrer"
//                           style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: 5,
//                             padding: "6px 14px",
//                             borderRadius: 50,
//                             background: "#25D366",
//                             color: "#fff",
//                             textDecoration: "none",
//                             fontSize: 12.5,
//                             fontWeight: 700,
//                           }}
//                         >
//                           WhatsApp
//                         </a>
//                       )}
//                     </div>
//                   </div>
//                   {q.email && (
//                     <div
//                       style={{ fontSize: 13, color: T.muted, marginBottom: 8 }}
//                     >
//                       📧 {q.email}
//                     </div>
//                   )}
//                   <div
//                     style={{
//                       background: T.blush,
//                       borderRadius: 10,
//                       padding: "12px 15px",
//                       fontSize: 14,
//                       color: T.dark,
//                       lineHeight: 1.6,
//                     }}
//                   >
//                     {q.message}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       )}

//       {/* Product grid */}
//       {view === "list" &&
//         (products.length === 0 ? (
//           <div
//             style={{ textAlign: "center", padding: "70px 0", color: T.muted }}
//           >
//             <div style={{ fontSize: 50, marginBottom: 14 }}>📭</div>
//             <p
//               style={{
//                 fontSize: 19,
//                 fontFamily: "Playfair Display,serif",
//                 color: T.dark,
//                 marginBottom: 8,
//               }}
//             >
//               No products yet
//             </p>
//             <p style={{ fontSize: 14 }}>Click "+ Add Product" to get started</p>
//           </div>
//         ) : (
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
//               gap: 16,
//             }}
//           >
//             {products.map((p) => (
//               <div
//                 key={p.id}
//                 style={{
//                   background: T.white,
//                   borderRadius: 18,
//                   overflow: "hidden",
//                   border: `1px solid ${T.brd}`,
//                   boxShadow: "0 3px 14px rgba(30,13,20,0.07)",
//                   display: "flex",
//                   flexDirection: "column",
//                 }}
//               >
//                 <div
//                   style={{
//                     height: 180,
//                     background: `linear-gradient(145deg,${T.blush},${T.rose})`,
//                     overflow: "hidden",
//                     position: "relative",
//                     flexShrink: 0,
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
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         height: "100%",
//                         color: T.muted,
//                       }}
//                     >
//                       <Ico.Pkg s={42} />
//                     </div>
//                   )}
//                   {p.images?.length > 1 && (
//                     <div
//                       style={{
//                         position: "absolute",
//                         bottom: 7,
//                         right: 7,
//                         background: "rgba(0,0,0,0.6)",
//                         color: "#fff",
//                         fontSize: 11,
//                         padding: "3px 8px",
//                         borderRadius: 20,
//                         fontWeight: 600,
//                       }}
//                     >
//                       📷 {p.images.length}
//                     </div>
//                   )}
//                   {p.trending && (
//                     <div
//                       style={{
//                         position: "absolute",
//                         top: 7,
//                         left: 7,
//                         background: `linear-gradient(135deg,${T.g},${T.gs})`,
//                         color: "#fff",
//                         fontSize: 10.5,
//                         padding: "3px 10px",
//                         borderRadius: 50,
//                         fontWeight: 700,
//                       }}
//                     >
//                       🔥 Trending
//                     </div>
//                   )}
//                 </div>
//                 <div
//                   style={{
//                     padding: "12px 14px 14px",
//                     flex: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                     gap: 5,
//                   }}
//                 >
//                   <div
//                     style={{
//                       fontSize: 10,
//                       color: T.g,
//                       fontWeight: 600,
//                       letterSpacing: 1,
//                       textTransform: "uppercase",
//                     }}
//                   >
//                     {p.category}
//                   </div>
//                   <div
//                     style={{
//                       fontFamily: "Playfair Display,serif",
//                       fontWeight: 600,
//                       color: T.dark,
//                       fontSize: 14.5,
//                       lineHeight: 1.3,
//                       whiteSpace: "nowrap",
//                       overflow: "hidden",
//                       textOverflow: "ellipsis",
//                     }}
//                   >
//                     {p.name}
//                   </div>
//                   <div
//                     style={{ display: "flex", alignItems: "baseline", gap: 7 }}
//                   >
//                     <span style={{ fontWeight: 800, color: T.p, fontSize: 15 }}>
//                       {INR(p.price)}
//                     </span>
//                     {p.originalPrice > p.price && (
//                       <span
//                         style={{
//                           fontSize: 12,
//                           color: T.muted,
//                           textDecoration: "line-through",
//                         }}
//                       >
//                         {INR(p.originalPrice)}
//                       </span>
//                     )}
//                   </div>
//                   {p.colors?.length > 0 && (
//                     <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
//                       {p.colors.slice(0, 8).map((c, i) => (
//                         <div
//                           key={i}
//                           title={c}
//                           style={{
//                             width: 12,
//                             height: 12,
//                             borderRadius: "50%",
//                             background: ch(c),
//                             border: "1.5px solid rgba(0,0,0,0.12)",
//                           }}
//                         />
//                       ))}
//                     </div>
//                   )}
//                   <div
//                     style={{
//                       display: "grid",
//                       gridTemplateColumns: "1fr 1fr",
//                       gap: 7,
//                       marginTop: "auto",
//                       paddingTop: 9,
//                     }}
//                   >
//                     <button
//                       onClick={() => openEdit(p)}
//                       style={{
//                         padding: "8px 0",
//                         borderRadius: 10,
//                         border: `1.5px solid ${T.p}`,
//                         background: "transparent",
//                         color: T.p,
//                         cursor: "pointer",
//                         fontWeight: 700,
//                         fontSize: 12.5,
//                         fontFamily: "Jost,sans-serif",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         gap: 5,
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.background = T.p;
//                         e.currentTarget.style.color = "#fff";
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.background = "transparent";
//                         e.currentTarget.style.color = T.p;
//                       }}
//                     >
//                       ✏️ Edit
//                     </button>
//                     {confirmDel === p.id ? (
//                       <div style={{ display: "flex", gap: 4 }}>
//                         <button
//                           onClick={() => handleDel(p.id)}
//                           disabled={delId === p.id}
//                           style={{
//                             flex: 1,
//                             padding: "8px 0",
//                             borderRadius: 10,
//                             border: "none",
//                             background: T.err,
//                             color: "#fff",
//                             cursor: "pointer",
//                             fontWeight: 700,
//                             fontSize: 12,
//                             fontFamily: "Jost,sans-serif",
//                           }}
//                         >
//                           {delId === p.id ? "…" : "Yes"}
//                         </button>
//                         <button
//                           onClick={cancelDelete}
//                           style={{
//                             flex: 1,
//                             padding: "8px 0",
//                             borderRadius: 10,
//                             border: `1.5px solid ${T.brd}`,
//                             background: "transparent",
//                             color: T.muted,
//                             cursor: "pointer",
//                             fontWeight: 700,
//                             fontSize: 12,
//                             fontFamily: "Jost,sans-serif",
//                           }}
//                         >
//                           No
//                         </button>
//                       </div>
//                     ) : (
//                       <button
//                         onClick={() => askDelete(p.id)}
//                         disabled={delId === p.id}
//                         style={{
//                           padding: "8px 0",
//                           borderRadius: 10,
//                           border: `1.5px solid ${T.err}60`,
//                           background: "#FFF0F0",
//                           color: T.err,
//                           cursor: "pointer",
//                           fontWeight: 700,
//                           fontSize: 12.5,
//                           fontFamily: "Jost,sans-serif",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                           gap: 5,
//                           opacity: delId === p.id ? 0.5 : 1,
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = T.err;
//                           e.currentTarget.style.color = "#fff";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = "#FFF0F0";
//                           e.currentTarget.style.color = T.err;
//                         }}
//                       >
//                         <Ico.Trash s={13} /> Delete
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ))}
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { T } from "../lib/constants";
import { ch } from "../lib/constants";
import { Ico } from "../components/Icons";
import { INR } from "../lib/utils";
import AddProduct from "../components/AddProduct";

/**
 * Admin panel — Google Sign-In + Email/Password login.
 * Session persisted in localStorage so admin stays logged in on refresh.
 */
export default function AdminPage({
  products,
  api,
  firebaseKey,
  googleClientId,
  adminEmail,
  onRefresh,
  toast,
  onAuthChange,
  onBack,
}) {
  const [authed, setAuthed] = useState(
    () => !!localStorage.getItem("admin_token"),
  );
  const [loginErr, setLoginErr] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [userInfo, setUserInfo] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admin_user") || "null");
    } catch {
      return null;
    }
  });
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [view, setView] = useState("list");
  const [editProduct, setEditProduct] = useState(null);
  const [delId, setDelId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnq, setLoadingEnq] = useState(false);
  const btnRef = useRef(null);

  // Notify parent of persisted login on mount
  useEffect(() => {
    if (authed) onAuthChange?.(true);
  }, []);

  // ── Load Google Identity Services script ──────────────────
  useEffect(() => {
    if (authed) return;
    const existing = document.getElementById("gsi-script");
    if (existing) {
      initGoogle();
      return;
    }
    const script = document.createElement("script");
    script.id = "gsi-script";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = initGoogle;
    document.head.appendChild(script);
  }, [authed]);

  const initGoogle = () => {
  if (!window.google || !btnRef.current) {
    setTimeout(initGoogle, 200);
    return;
  }
  // Prevent calling initialize() more than once
  if (window.__gsiInitialized) {
    window.google.accounts.id.renderButton(btnRef.current, {
      theme: "outline", size: "large", shape: "pill",
      text: "signin_with", logo_alignment: "left", width: 300,
    });
    return;
  }
  window.__gsiInitialized = true;
  // const initGoogle = () => {
  //   if (!window.google || !btnRef.current) {
  //     setTimeout(initGoogle, 200);
  //     return;
  //   }
    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: handleCredential,
      auto_select: false,
    });
    window.google.accounts.id.renderButton(btnRef.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "signin_with",
      logo_alignment: "left",
      width: 300,
    });
  };

  // ── Helper: persist login ─────────────────────────────────
  const persistLogin = (token, user) => {
    localStorage.setItem("admin_token", token);
    localStorage.setItem("admin_user", JSON.stringify(user));
    setUserInfo(user);
    setAuthed(true);
    onAuthChange?.(true);
  };

  // ── Google Sign-In ────────────────────────────────────────
  const handleCredential = async (response) => {
    setLoggingIn(true);
    setLoginErr("");
    try {
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${firebaseKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            postBody: `id_token=${response.credential}&providerId=google.com`,
            requestUri: window.location.origin,
            returnIdpCredential: true,
            returnSecureToken: true,
          }),
        },
      );
      const data = await res.json();
      if (data.error) {
        setLoginErr("Google sign-in failed. Please try again.");
      } else if (data.email !== adminEmail) {
        setLoginErr("Access denied. Only the admin account can log in.");
        window.google?.accounts?.id?.disableAutoSelect();
      } else {
        persistLogin(data.idToken, {
          name: data.displayName,
          email: data.email,
          photo: data.photoUrl,
        });
      }
    } catch {
      setLoginErr("Network error. Please try again.");
    }
    setLoggingIn(false);
  };

  // ── Email / Password Sign-In ──────────────────────────────
  const handleEmailLogin = async () => {
    if (!emailInput || !passwordInput) {
      setLoginErr("Please enter your email and password.");
      return;
    }
    setLoggingIn(true);
    setLoginErr("");
    try {
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${firebaseKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: emailInput,
            password: passwordInput,
            returnSecureToken: true,
          }),
        },
      );
      const data = await res.json();
      if (data.error) {
        setLoginErr("Invalid email or password. Please try again.");
        // setLoginErr(data.error.message);
      } else if (data.email !== adminEmail) {
        setLoginErr("Access denied. Only the admin account can log in.");
      } else {
        persistLogin(data.idToken, {
          name: data.displayName || data.email,
          email: data.email,
          photo: null,
        });
      }
    } catch {
      setLoginErr("Network error. Please try again.");
    }
    setLoggingIn(false);
  };

  // ── Logout ────────────────────────────────────────────────
  const handleLogout = () => {
    window.google?.accounts?.id?.disableAutoSelect();
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setAuthed(false);
    onAuthChange?.(false);
    setUserInfo(null);
    setLoginErr("");
    setView("list");
  };

  // ── Product actions ───────────────────────────────────────
  const openEdit = (p) => {
    setEditProduct(p);
    setView("edit");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const askDelete = (id) => setConfirmDel(id);
  const cancelDelete = () => setConfirmDel(null);

  const handleDel = async (id) => {
    setDelId(id);
    setConfirmDel(null);
    try {
      await api.del("products", id);
      await onRefresh();
      toast("Product deleted");
    } catch (e) {
      toast("Error: " + e.message, "error");
    }
    setDelId(null);
  };

  const loadEnquiries = async () => {
    setLoadingEnq(true);
    try {
      const list = await api.list("enquiries");
      setEnquiries(
        list.sort((a, b) =>
          (b.createdAt || "").localeCompare(a.createdAt || ""),
        ),
      );
    } catch (e) {
      toast("Could not load enquiries: " + e.message, "error");
    }
    setLoadingEnq(false);
  };

  useEffect(() => {
    if (authed && view === "enquiries") loadEnquiries();
  }, [authed, view]);

  // ── Login gate ────────────────────────────────────────────
  if (!authed)
    return (
      <div style={{ maxWidth: 420, margin: "80px auto", padding: "0 16px" }}>
        <div
          style={{
            background: T.white,
            borderRadius: 26,
            padding: "48px 36px",
            boxShadow: "0 10px 40px rgba(30,13,20,0.13)",
            border: `1px solid ${T.brd}`,
            textAlign: "center",
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: `linear-gradient(135deg,${T.pd},${T.p})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              color: "#fff",
            }}
          >
            <Ico.Gear s={28} />
          </div>

          <h2
            style={{
              fontFamily: "Playfair Display,serif",
              color: T.dark,
              marginBottom: 6,
              fontSize: 24,
            }}
          >
            Admin Login
          </h2>
          <p
            style={{
              color: T.muted,
              fontSize: 14,
              marginBottom: 28,
              lineHeight: 1.6,
            }}
          >
            Sign in to manage the store.
          </p>

          {/* ── Email / Password ── */}
          <div style={{ marginBottom: 4, textAlign: "left" }}>
            <input
              type="email"
              placeholder="Admin Email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                padding: "11px 14px",
                marginBottom: 10,
                borderRadius: 10,
                border: `1.5px solid ${T.brd}`,
                fontSize: 14,
                outline: "none",
                boxSizing: "border-box",
                fontFamily: "Jost,sans-serif",
                color: 'white',
              }}
            />
            <div style={{ position: "relative", marginBottom: 12 }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleEmailLogin()}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "11px 42px 11px 14px",
                  borderRadius: 10,
                  border: `1.5px solid ${T.brd}`,
                  fontSize: 14,
                  outline: "none",
                  boxSizing: "border-box",
                  fontFamily: "Jost,sans-serif",
                  color: 'white',
                }}
              />
              <button
                onClick={() => setShowPassword((s) => !s)}
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 16,
                  color: T.muted,
                }}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            <button
              onClick={handleEmailLogin}
              disabled={loggingIn}
              style={{
                width: "100%",
                padding: "11px 0",
                borderRadius: 10,
                background: `linear-gradient(135deg,${T.pd},${T.p})`,
                color: "#fff",
                border: "none",
                fontSize: 15,
                fontWeight: 700,
                cursor: loggingIn ? "not-allowed" : "pointer",
                fontFamily: "Jost,sans-serif",
                opacity: loggingIn ? 0.7 : 1,
              }}
            >
              {loggingIn ? "Signing in…" : "Sign in with Email"}
            </button>
          </div>

          {/* ── Divider ── */}
          <div
            style={{ display: "flex", alignItems: "center", margin: "18px 0" }}
          >
            <div style={{ flex: 1, height: 1, background: T.brd }} />
            <span style={{ margin: "0 12px", color: T.muted, fontSize: 13 }}>
              or
            </span>
            <div style={{ flex: 1, height: 1, background: T.brd }} />
          </div>

          {/* ── Google Sign-In button ── */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            {loggingIn ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: T.muted,
                  fontSize: 14,
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    border: `3px solid ${T.brd}`,
                    borderTop: `3px solid ${T.p}`,
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Verifying…
              </div>
            ) : (
              <div ref={btnRef} />
            )}
          </div>

          {/* ── Error ── */}
          {loginErr && (
            <div
              style={{
                background: "#FFF0F0",
                border: `1px solid ${T.err}40`,
                borderRadius: 12,
                padding: "12px 16px",
                color: T.err,
                fontSize: 13.5,
                marginBottom: 16,
                lineHeight: 1.5,
              }}
            >
              ⚠ {loginErr}
            </div>
          )}

          {/* ── Security note ── */}
          <div
            style={{
              background: T.blush,
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              textAlign: "left",
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 16, flexShrink: 0 }}>🔒</span>
            <p
              style={{
                fontSize: 12.5,
                color: T.mid,
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Only the authorised admin account can access this panel. All other
              accounts will be rejected.
            </p>
          </div>

          <button
            onClick={onBack}
            style={{
              background: "none",
              border: "none",
              color: T.muted,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "Jost,sans-serif",
            }}
          >
            ← Back to Store
          </button>
        </div>
      </div>
    );

  // ── Authenticated admin panel ─────────────────────────────
  return (
    <div
      style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 10px 80px" }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {userInfo?.photo && (
            <img
              src={userInfo.photo}
              alt={userInfo.name}
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `2px solid ${T.p}`,
              }}
            />
          )}
          <div>
            <h1
              style={{
                fontFamily: "Playfair Display,serif",
                color: T.dark,
                margin: "0 0 2px",
                fontSize: 22,
              }}
            >
              Admin Panel
            </h1>
            <p style={{ color: T.muted, margin: 0, fontSize: 12 }}>
              {userInfo?.email}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            onClick={onBack}
            style={{
              padding: "9px 18px",
              borderRadius: 50,
              border: `1.5px solid ${T.brd}`,
              background: "transparent",
              color: T.muted,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "Jost,sans-serif",
            }}
          >
            ← Store
          </button>
          <button
            onClick={() => {
              setEditProduct(null);
              setView("list");
            }}
            style={{
              padding: "9px 18px",
              borderRadius: 50,
              border: "none",
              background:
                view === "list" || view === "add" || view === "edit"
                  ? `linear-gradient(135deg,${T.pd},${T.p})`
                  : T.brd,
              color:
                view === "list" || view === "add" || view === "edit"
                  ? "#fff"
                  : T.muted,
              fontWeight: 700,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "Jost,sans-serif",
            }}
          >
            📦 Products
          </button>
          <button
            onClick={() => setView("enquiries")}
            style={{
              padding: "9px 18px",
              borderRadius: 50,
              border: "none",
              background:
                view === "enquiries"
                  ? `linear-gradient(135deg,${T.g},${T.gs})`
                  : T.brd,
              color: view === "enquiries" ? "#fff" : T.muted,
              fontWeight: 700,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "Jost,sans-serif",
            }}
          >
            💌 Enquiries
          </button>
          {(view === "list" || view === "add" || view === "edit") && (
            <button
              onClick={() => {
                setEditProduct(null);
                setView((v) => (v === "add" ? "list" : "add"));
              }}
              className="btn-bounce"
              style={{
                padding: "9px 22px",
                borderRadius: 50,
                border: "none",
                background:
                  view === "add" || view === "edit"
                    ? T.muted
                    : `linear-gradient(135deg,#1A7A40,#27AE60)`,
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "Jost,sans-serif",
                boxShadow:
                  view === "add" || view === "edit"
                    ? "none"
                    : "0 4px 14px rgba(26,122,64,0.4)",
              }}
            >
              {view === "add" || view === "edit"
                ? "← Back to List"
                : "+ Add Product"}
            </button>
          )}
          <button
            onClick={handleLogout}
            style={{
              padding: "9px 18px",
              borderRadius: 50,
              border: `1.5px solid ${T.err}60`,
              background: "#FFF0F0",
              color: T.err,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "Jost,sans-serif",
              fontWeight: 600,
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Stats */}
      {view === "list" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: 12,
            marginBottom: 22,
          }}
        >
          {[
            { emoji: "📦", label: "Total Products", val: products.length },
            {
              emoji: "🔥",
              label: "Trending",
              val: products.filter((p) => p.trending).length,
            },
            {
              emoji: "🏷️",
              label: "Categories",
              val: new Set(products.map((p) => p.category).filter(Boolean))
                .size,
            },
          ].map((st) => (
            <div
              key={st.label}
              style={{
                background: T.white,
                borderRadius: 14,
                padding: "16px 18px",
                border: `1px solid ${T.brd}`,
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
              }}
            >
              <span style={{ fontSize: 26 }}>{st.emoji}</span>
              <div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: T.p,
                    lineHeight: 1,
                  }}
                >
                  {st.val}
                </div>
                <div style={{ fontSize: 11.5, color: T.muted, marginTop: 2 }}>
                  {st.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit */}
      {(view === "add" || view === "edit") && (
        <AddProduct
          api={api}
          product={view === "edit" ? editProduct : undefined}
          onDone={() => {
            setView("list");
            setEditProduct(null);
          }}
          onRefresh={onRefresh}
          toast={toast}
        />
      )}

      {/* Enquiries */}
      {view === "enquiries" && (
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <h2
              style={{
                fontFamily: "Playfair Display,serif",
                color: T.dark,
                fontSize: 20,
                margin: 0,
              }}
            >
              Customer Enquiries
            </h2>
            <button
              onClick={loadEnquiries}
              style={{
                padding: "8px 18px",
                borderRadius: 50,
                border: `1.5px solid ${T.brd}`,
                background: "transparent",
                color: T.muted,
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "Jost,sans-serif",
              }}
            >
              ↻ Refresh
            </button>
          </div>
          {loadingEnq ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  border: `4px solid ${T.brd}`,
                  borderTop: `4px solid ${T.g}`,
                  borderRadius: "50%",
                  animation: "spin 0.85s linear infinite",
                  margin: "0 auto",
                }}
              />
            </div>
          ) : enquiries.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "60px 0", color: T.muted }}
            >
              <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
              <p
                style={{
                  fontFamily: "Playfair Display,serif",
                  fontSize: 18,
                  color: T.dark,
                }}
              >
                No enquiries yet
              </p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {enquiries.map((q) => (
                <div
                  key={q.id}
                  style={{
                    background: T.white,
                    borderRadius: 16,
                    padding: "18px 20px",
                    border: `1px solid ${T.brd}`,
                    boxShadow: "0 2px 10px rgba(30,13,20,0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          background: `linear-gradient(135deg,${T.g},${T.gs})`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontWeight: 800,
                          fontSize: 16,
                        }}
                      >
                        {q.name?.[0]?.toUpperCase() || "?"}
                      </div>
                      <div>
                        <div
                          style={{
                            fontWeight: 700,
                            color: T.dark,
                            fontSize: 15,
                          }}
                        >
                          {q.name}
                        </div>
                        <div style={{ fontSize: 12, color: T.muted }}>
                          {q.createdAt
                            ? new Date(q.createdAt).toLocaleString()
                            : ""}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {q.phone && (
                        <a
                          href={`tel:${q.phone}`}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "6px 14px",
                            borderRadius: 50,
                            background: `linear-gradient(135deg,#25D366,#128C7E)`,
                            color: "#fff",
                            textDecoration: "none",
                            fontSize: 12.5,
                            fontWeight: 700,
                          }}
                        >
                          📞 {q.phone}
                        </a>
                      )}
                      {q.phone && (
                        <a
                          href={`https://wa.me/${q.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "6px 14px",
                            borderRadius: 50,
                            background: "#25D366",
                            color: "#fff",
                            textDecoration: "none",
                            fontSize: 12.5,
                            fontWeight: 700,
                          }}
                        >
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                  {q.email && (
                    <div
                      style={{ fontSize: 13, color: T.muted, marginBottom: 8 }}
                    >
                      📧 {q.email}
                    </div>
                  )}
                  <div
                    style={{
                      background: T.blush,
                      borderRadius: 10,
                      padding: "12px 15px",
                      fontSize: 14,
                      color: T.dark,
                      lineHeight: 1.6,
                    }}
                  >
                    {q.message}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Product grid */}
      {view === "list" &&
        (products.length === 0 ? (
          <div
            style={{ textAlign: "center", padding: "70px 0", color: T.muted }}
          >
            <div style={{ fontSize: 50, marginBottom: 14 }}>📭</div>
            <p
              style={{
                fontSize: 19,
                fontFamily: "Playfair Display,serif",
                color: T.dark,
                marginBottom: 8,
              }}
            >
              No products yet
            </p>
            <p style={{ fontSize: 14 }}>Click "+ Add Product" to get started</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
              gap: 16,
            }}
          >
            {products.map((p) => (
              <div
                key={p.id}
                style={{
                  background: T.white,
                  borderRadius: 18,
                  overflow: "hidden",
                  border: `1px solid ${T.brd}`,
                  boxShadow: "0 3px 14px rgba(30,13,20,0.07)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    height: 180,
                    background: `linear-gradient(145deg,${T.blush},${T.rose})`,
                    overflow: "hidden",
                    position: "relative",
                    flexShrink: 0,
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
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        height: "100%",
                        color: T.muted,
                      }}
                    >
                      <Ico.Pkg s={42} />
                    </div>
                  )}
                  {p.images?.length > 1 && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 7,
                        right: 7,
                        background: "rgba(0,0,0,0.6)",
                        color: "#fff",
                        fontSize: 11,
                        padding: "3px 8px",
                        borderRadius: 20,
                        fontWeight: 600,
                      }}
                    >
                      📷 {p.images.length}
                    </div>
                  )}
                  {p.trending && (
                    <div
                      style={{
                        position: "absolute",
                        top: 7,
                        left: 7,
                        background: `linear-gradient(135deg,${T.g},${T.gs})`,
                        color: "#fff",
                        fontSize: 10.5,
                        padding: "3px 10px",
                        borderRadius: 50,
                        fontWeight: 700,
                      }}
                    >
                      🔥 Trending
                    </div>
                  )}
                </div>
                <div
                  style={{
                    padding: "12px 14px 14px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: T.g,
                      fontWeight: 600,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                    }}
                  >
                    {p.category}
                  </div>
                  <div
                    style={{
                      fontFamily: "Playfair Display,serif",
                      fontWeight: 600,
                      color: T.dark,
                      fontSize: 14.5,
                      lineHeight: 1.3,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "baseline", gap: 7 }}
                  >
                    <span style={{ fontWeight: 800, color: T.p, fontSize: 15 }}>
                      {INR(p.price)}
                    </span>
                    {p.originalPrice > p.price && (
                      <span
                        style={{
                          fontSize: 12,
                          color: T.muted,
                          textDecoration: "line-through",
                        }}
                      >
                        {INR(p.originalPrice)}
                      </span>
                    )}
                  </div>
                  {p.colors?.length > 0 && (
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                      {p.colors.slice(0, 8).map((c, i) => (
                        <div
                          key={i}
                          title={c}
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            background: ch(c),
                            border: "1.5px solid rgba(0,0,0,0.12)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 7,
                      marginTop: "auto",
                      paddingTop: 9,
                    }}
                  >
                    <button
                      onClick={() => openEdit(p)}
                      style={{
                        padding: "8px 0",
                        borderRadius: 10,
                        border: `1.5px solid ${T.p}`,
                        background: "transparent",
                        color: T.p,
                        cursor: "pointer",
                        fontWeight: 700,
                        fontSize: 12.5,
                        fontFamily: "Jost,sans-serif",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 5,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = T.p;
                        e.currentTarget.style.color = "#fff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = T.p;
                      }}
                    >
                      ✏️ Edit
                    </button>
                    {confirmDel === p.id ? (
                      <div style={{ display: "flex", gap: 4 }}>
                        <button
                          onClick={() => handleDel(p.id)}
                          disabled={delId === p.id}
                          style={{
                            flex: 1,
                            padding: "8px 0",
                            borderRadius: 10,
                            border: "none",
                            background: T.err,
                            color: "#fff",
                            cursor: "pointer",
                            fontWeight: 700,
                            fontSize: 12,
                            fontFamily: "Jost,sans-serif",
                          }}
                        >
                          {delId === p.id ? "…" : "Yes"}
                        </button>
                        <button
                          onClick={cancelDelete}
                          style={{
                            flex: 1,
                            padding: "8px 0",
                            borderRadius: 10,
                            border: `1.5px solid ${T.brd}`,
                            background: "transparent",
                            color: T.muted,
                            cursor: "pointer",
                            fontWeight: 700,
                            fontSize: 12,
                            fontFamily: "Jost,sans-serif",
                          }}
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => askDelete(p.id)}
                        disabled={delId === p.id}
                        style={{
                          padding: "8px 0",
                          borderRadius: 10,
                          border: `1.5px solid ${T.err}60`,
                          background: "#FFF0F0",
                          color: T.err,
                          cursor: "pointer",
                          fontWeight: 700,
                          fontSize: 12.5,
                          fontFamily: "Jost,sans-serif",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          opacity: delId === p.id ? 0.5 : 1,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = T.err;
                          e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#FFF0F0";
                          e.currentTarget.style.color = T.err;
                        }}
                      >
                        <Ico.Trash s={13} /> Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}
