// import {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   lazy,
//   Suspense,
// } from "react";

// // ── Lib ───────────────────────────────────────────────────
// import { GLOBAL_CSS, T } from "./lib/constants";
// import { makeAPI } from "./lib/firebase";
// import { INR } from "./lib/utils";

// // ── Eagerly loaded ────────────────────────────────────────
// import Navbar from "./components/Navbar";
// import Toast from "./components/Toast";
// import FormField from "./components/FormField";
// import Footer from "./components/Footer";
// import QuickViewModal from "./components/QuickViewModal";

// // ── Lazy loaded pages ─────────────────────────────────────
// const HomePage = lazy(() => import("./pages/HomePage"));
// const DetailPage = lazy(() => import("./pages/DetailPage"));
// const CartPage = lazy(() => import("./pages/CartPage"));
// const AdminPage = lazy(() => import("./pages/AdminPage"));
// const ContactPage = lazy(() => import("./pages/ContactPage"));

// // ── Page loading fallback ─────────────────────────────────
// function PageLoader() {
//   return (
//     <div
//       style={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         minHeight: "60vh",
//       }}
//     >
//       <div
//         style={{
//           width: 46,
//           height: 46,
//           border: `4px solid ${T.brd}`,
//           borderTop: `4px solid ${T.p}`,
//           borderRadius: "50%",
//           animation: "spin 0.85s linear infinite",
//         }}
//       />
//     </div>
//   );
// }

// export default function App() {
//   // ═══════════════════════════════════════════════════════
//   // STORE CONFIGURATION — edit anything here
//   // ═══════════════════════════════════════════════════════
//   const STORE = {
//     brand: "Dania Collection",
//     whatsapp: "918247651292",
//     adminPin: "Dania_collection",
//     firebase: {
//       apiKey: "AIzaSyBlqzIalWLK0SzRiXOkQo_IPH4A-4TOIYY",
//       projectId: "dania-d71d9",
//       storageBucket: "dania-d71d9.firebasestorage.app",
//     },
//   };

//   // ── Inject global CSS + shimmer once ─────────────────────
//   useEffect(() => {
//     const s = document.createElement("style");
//     s.textContent =
//       GLOBAL_CSS +
//       `
//       @keyframes shimmer {
//         0%   { background-position: -200% 0; }
//         100% { background-position:  200% 0; }
//       }
//     `;
//     document.head.appendChild(s);
//     return () => document.head.removeChild(s);
//   }, []);

//   // ── Site protection ───────────────────────────────────────
//   useEffect(() => {
//     const noContext = (e) => e.preventDefault();
//     const noDevTools = (e) => {
//       if (
//         e.key === "F12" ||
//         (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key)) ||
//         (e.ctrlKey && ["u", "U", "s", "S"].includes(e.key))
//       ) {
//         e.preventDefault();
//         return false;
//       }
//     };
//     const noDrag = (e) => {
//       if (e.target.tagName === "IMG") e.preventDefault();
//     };

//     document.addEventListener("contextmenu", noContext);
//     document.addEventListener("keydown", noDevTools);
//     document.addEventListener("dragstart", noDrag);
//     document.body.style.userSelect = "none";
//     document.body.style.webkitUserSelect = "none";

//     return () => {
//       document.removeEventListener("contextmenu", noContext);
//       document.removeEventListener("keydown", noDevTools);
//       document.removeEventListener("dragstart", noDrag);
//       document.body.style.userSelect = "";
//       document.body.style.webkitUserSelect = "";
//     };
//   }, []);

//   // ── Cart (persisted) ──────────────────────────────────────
//   const [cart, setCart] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("dania-cart") || "[]");
//     } catch {
//       return [];
//     }
//   });

//   // ── Runtime state ─────────────────────────────────────────
//   const [api, setApi] = useState(null);
//   const [page, setPage] = useState("home");
//   const [selProd, setSelProd] = useState(null);
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [toastState, setToastState] = useState(null);
//   const [quickViewProd, setQuickViewProd] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   //==Search suggestions===============================
//   const suggestions = products
//     .filter(
//       (p) =>
//         searchQuery &&
//         p.name?.toLowerCase().includes(searchQuery.toLowerCase()),
//     )
//     .slice(0, 5);

//   // ── Checkout state ────────────────────────────────────────
//   const [showCheckout, setShowCheckout] = useState(false);
//   const [customer, setCustomer] = useState({
//     name: "",
//     phone: "",
//     address: "",
//     city: "",
//   });
//   const [custErr, setCustErr] = useState("");

//   // ── Build API once on mount ───────────────────────────────
//   useEffect(() => {
//     setApi(
//       makeAPI(
//         STORE.firebase.projectId,
//         STORE.firebase.apiKey,
//         STORE.firebase.storageBucket,
//       ),
//     );
//   }, []);

//   useEffect(() => {
//     if (api) load();
//   }, [api]);
//   useEffect(() => {
//     localStorage.setItem("dania-cart", JSON.stringify(cart));
//   }, [cart]);

//   // ── Load products ─────────────────────────────────────────
//   const load = useCallback(async () => {
//     if (!api) return;
//     setLoading(true);
//     try {
//       setProducts(await api.list("products"));
//     } catch (e) {
//       showToast("Load failed: " + e.message, "error");
//     }
//     setLoading(false);
//   }, [api]);

//   // ── Toast ─────────────────────────────────────────────────
//   const showToast = useCallback((msg, type = "success") => {
//     setToastState({ msg, type });
//     setTimeout(() => setToastState(null), 3200);
//   }, []);

//   // ── Cart actions ──────────────────────────────────────────
//   const addToCart = useCallback(
//     (product, size, color, qty = 1) => {
//       const key = `${product.id}|${size}|${color}`;
//       setCart((prev) => {
//         const ex = prev.find((i) => i.key === key);
//         if (ex)
//           return prev.map((i) =>
//             i.key === key ? { ...i, qty: i.qty + qty } : i,
//           );
//         return [...prev, { key, product, size, color, qty }];
//       });
//       showToast("Added to cart! 🛍️");
//     },
//     [showToast],
//   );

//   const rmCart = useCallback(
//     (key) => setCart((p) => p.filter((i) => i.key !== key)),
//     [],
//   );
//   const updQty = useCallback(
//     (key, qty) =>
//       qty < 1
//         ? rmCart(key)
//         : setCart((p) => p.map((i) => (i.key === key ? { ...i, qty } : i))),
//     [rmCart],
//   );

//   // ── Checkout ──────────────────────────────────────────────
//   const openCheckout = useCallback(() => {
//     setCustomer({ name: "", phone: "", address: "", city: "" });
//     setCustErr("");
//     setShowCheckout(true);
//   }, []);

//   const confirmOrder = useCallback(() => {
//     if (!customer.name.trim() || !customer.phone.trim()) {
//       setCustErr("Name and phone number are required.");
//       return;
//     }

//     const lines = cart
//       .map(
//         (i, n) =>
//           `${n + 1}. *${i.product.name}*\n   • Size: ${i.size}  |  Colour: ${i.color}  |  Qty: ${i.qty}\n   • ${INR(i.product.price * i.qty)}`,
//       )
//       .join("\n\n");

//     const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

//     const msg = `🌸 *Order — ${STORE.brand}* 🌸

// 👤 *Customer Details*
// • Name: ${customer.name}
// • Phone: ${customer.phone}${customer.address ? `\n• Address: ${customer.address}` : ""}${customer.city ? `\n• City: ${customer.city}` : ""}

// 🛍 *Items Ordered*

// ${lines}

// ${"─".repeat(26)}
// *Total: ${INR(total)}*

// Kindly confirm availability & delivery 💫`;

//     window.open(
//       `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`,
//       "_blank",
//     );
//     setShowCheckout(false);
//   }, [cart, customer]);

//   // ── Navigation ────────────────────────────────────────────
//   const nav = useCallback((pg, prod = null) => {
//     setPage(pg);
//     if (prod !== null) setSelProd(prod);
//     if(pg !== "home") setSearchQuery("");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, []);

//   // ── Derived values ────────────────────────────────────────
//   const cartTotal = useMemo(
//     () => cart.reduce((s, i) => s + i.product.price * i.qty, 0),
//     [cart],
//   );
//   const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

//   // ── Render ────────────────────────────────────────────────
//   return (
//     <div style={{ minHeight: "100vh", background: T.cream, color: T.dark }}>
//       {/* <Navbar cart={cart} nav={nav} brand={STORE.brand} /> */}
//       {page !== "admin" && (
//         <Navbar
//           cart={cart}
//           nav={nav}
//           brand={STORE.brand}
//           suggestions={suggestions}
//           onSearch={(q) => {
//             setSearchQuery(q);
//             nav("home");
//           }}
//           onSuggestionClick={(product) => {
//             setSearchQuery(product.name);
//             nav("detail", product);
//           }}
//         />
//       )}

//       <Suspense fallback={<PageLoader />}>
//         {page === "home" && (
//           <HomePage
//             products={products.filter(
//               (p) =>
//                 !searchQuery ||
//                 p.name?.toLowerCase().includes(searchQuery.toLowerCase()),
//             )}
//             loading={loading}
//             onClick={(p) => nav("detail", p)}
//             onAdd={addToCart}
//             onQuickView={(p) => setQuickViewProd(p)}
//           />
//         )}
//         {page === "detail" && selProd && (
//           <DetailPage
//             product={selProd}
//             onAdd={addToCart}
//             onBack={() => nav("home")}
//             waNum={STORE.whatsapp}
//           />
//         )}
//         {page === "cart" && (
//           <CartPage
//             cart={cart}
//             onQty={updQty}
//             onRemove={rmCart}
//             onOrder={openCheckout}
//             onBack={() => nav("home")}
//           />
//         )}
//         {page === "admin" && (
//           <AdminPage
//             products={products}
//             api={api}
//             pin={STORE.adminPin}
//             onRefresh={load}
//             toast={showToast}
//             onBack={() => nav("home")}
//           />
//         )}
//         {page === "contact" && (
//           <ContactPage api={api} onBack={() => nav("home")} toast={showToast} />
//         )}
//       </Suspense>

//       {toastState && <Toast msg={toastState.msg} type={toastState.type} />}

//       {/* ── Quick View Modal ───────────────────────────────── */}
//       {quickViewProd && (
//         <QuickViewModal
//           product={quickViewProd}
//           onAdd={addToCart}
//           onViewFull={() => {
//             nav("detail", quickViewProd);
//             setQuickViewProd(null);
//           }}
//           onClose={() => setQuickViewProd(null)}
//         />
//       )}

//       {/* ── Checkout Modal ─────────────────────────────────── */}
//       {showCheckout && (
//         <div
//           onClick={(e) =>
//             e.target === e.currentTarget && setShowCheckout(false)
//           }
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(30,13,20,0.55)",
//             zIndex: 800,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             padding: 20,
//             backdropFilter: "blur(4px)",
//           }}
//         >
//           <div
//             style={{
//               background: T.white,
//               borderRadius: 24,
//               padding: "36px 32px",
//               maxWidth: 460,
//               width: "100%",
//               boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
//               animation: "pop 0.25s ease",
//             }}
//           >
//             <div style={{ textAlign: "center", marginBottom: 24 }}>
//               <div style={{ fontSize: 36, marginBottom: 8 }}>🛍️</div>
//               <h2
//                 style={{
//                   fontFamily: "Playfair Display,serif",
//                   color: T.dark,
//                   fontSize: 22,
//                   margin: "0 0 6px",
//                 }}
//               >
//                 Almost Done!
//               </h2>
//               <p style={{ color: T.muted, fontSize: 13.5 }}>
//                 Enter your details so we can confirm your order
//               </p>
//             </div>

//             <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//               <FormField
//                 label="Full Name *"
//                 value={customer.name}
//                 onChange={(v) => {
//                   setCustomer((c) => ({ ...c, name: v }));
//                   setCustErr("");
//                 }}
//                 placeholder="Ayesha Khan"
//               />
//               <FormField
//                 label="Phone Number *"
//                 value={customer.phone}
//                 onChange={(v) => {
//                   setCustomer((c) => ({ ...c, phone: v }));
//                   setCustErr("");
//                 }}
//                 placeholder="03001234567"
//                 type="tel"
//               />
//               <FormField
//                 label="Delivery Address"
//                 value={customer.address}
//                 onChange={(v) => setCustomer((c) => ({ ...c, address: v }))}
//                 placeholder="House 5, Street 3, Block B..."
//               />
//               <FormField
//                 label="City"
//                 value={customer.city}
//                 onChange={(v) => setCustomer((c) => ({ ...c, city: v }))}
//                 placeholder="Lahore"
//               />
//             </div>

//             {custErr && (
//               <p
//                 style={{
//                   color: T.err,
//                   fontSize: 12.5,
//                   marginTop: 10,
//                   textAlign: "center",
//                 }}
//               >
//                 ⚠ {custErr}
//               </p>
//             )}

//             <div
//               style={{
//                 background: T.blush,
//                 borderRadius: 12,
//                 padding: "12px 16px",
//                 margin: "18px 0",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//               }}
//             >
//               <span style={{ fontSize: 13, color: T.mid }}>
//                 {cartCount} item{cartCount !== 1 ? "s" : ""}
//               </span>
//               <span style={{ fontWeight: 800, color: T.p, fontSize: 16 }}>
//                 {INR(cartTotal)}
//               </span>
//             </div>

//             <button
//               onClick={confirmOrder}
//               className="btn-bounce"
//               style={{
//                 width: "100%",
//                 padding: "15px",
//                 borderRadius: 50,
//                 border: "none",
//                 background: "#25D366",
//                 color: "#fff",
//                 fontSize: 15,
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: 9,
//                 boxShadow: "0 5px 18px rgba(37,211,102,0.35)",
//                 fontFamily: "Jost,sans-serif",
//                 marginBottom: 10,
//               }}
//             >
//               <svg
//                 width={19}
//                 height={19}
//                 viewBox="0 0 24 24"
//                 fill="currentColor"
//               >
//                 <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
//               </svg>
//               Confirm & Send to WhatsApp
//             </button>

//             <button
//               onClick={() => setShowCheckout(false)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 borderRadius: 50,
//                 border: `1.5px solid ${T.brd}`,
//                 background: "transparent",
//                 color: T.muted,
//                 fontSize: 14,
//                 fontWeight: 600,
//                 cursor: "pointer",
//                 fontFamily: "Jost,sans-serif",
//               }}
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {/* ── Footer ───────────────────────────────────────────── */}
//       <Footer
//         brand={STORE.brand}
//         waNum={STORE.whatsapp}
//         onCategoryClick={() => nav("home")}
//       />
//     </div>
//   );
// }

import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  lazy,
  Suspense,
} from "react";

// ── Lib ───────────────────────────────────────────────────
import { GLOBAL_CSS, T } from "./lib/constants";
import { makeAPI } from "./lib/firebase";
import { INR } from "./lib/utils";

// ── Eagerly loaded ────────────────────────────────────────
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import FormField from "./components/FormField";
import Footer from "./components/Footer";
import QuickViewModal from "./components/QuickViewModal";

// ── Lazy loaded pages ─────────────────────────────────────
const HomePage = lazy(() => import("./pages/HomePage"));
const DetailPage = lazy(() => import("./pages/DetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

// ── Page loading fallback ─────────────────────────────────
function PageLoader() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          border: `4px solid ${T.brd}`,
          borderTop: `4px solid ${T.p}`,
          borderRadius: "50%",
          animation: "spin 0.85s linear infinite",
        }}
      />
    </div>
  );
}

export default function App() {
  // ═══════════════════════════════════════════════════════
  // STORE CONFIGURATION — edit anything here
  // ═══════════════════════════════════════════════════════
  const STORE = {
    brand: "Dania Collection",
    whatsapp: "918247651292",
    // ── Admin Google Auth ──────────────────────────────────
    // 1. Firebase Console → Authentication → Sign-in method → Google → Enable
    // 2. Copy the "Web client ID" shown there and paste below
    googleClientId:
      "632905300860-sic41pga70t7j1g1fgrlu4kb6f7evase.apps.googleusercontent.com",
    // 3. Only this Google account email can access admin
    adminEmail: "mohammedyahiya605@gmail.com",
    firebase: {
      apiKey: "AIzaSyBlqzIalWLK0SzRiXOkQo_IPH4A-4TOIYY",
      projectId: "dania-d71d9",
      storageBucket: "dania-d71d9.firebasestorage.app",
    },
  };

  // ── Inject global CSS + shimmer once ─────────────────────
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent =
      GLOBAL_CSS +
      `
      @keyframes shimmer {
        0%   { background-position: -200% 0; }
        100% { background-position:  200% 0; }
      }
    `;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  // ── Site protection ───────────────────────────────────────
  useEffect(() => {
    const noContext = (e) => e.preventDefault();
    const noDevTools = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key)) ||
        (e.ctrlKey && ["u", "U", "s", "S"].includes(e.key))
      ) {
        e.preventDefault();
        return false;
      }
    };
    const noDrag = (e) => {
      if (e.target.tagName === "IMG") e.preventDefault();
    };

    document.addEventListener("contextmenu", noContext);
    document.addEventListener("keydown", noDevTools);
    document.addEventListener("dragstart", noDrag);
    document.body.style.userSelect = "none";
    document.body.style.webkitUserSelect = "none";

    return () => {
      document.removeEventListener("contextmenu", noContext);
      document.removeEventListener("keydown", noDevTools);
      document.removeEventListener("dragstart", noDrag);
      document.body.style.userSelect = "";
      document.body.style.webkitUserSelect = "";
    };
  }, []);

  // ── Cart (persisted) ──────────────────────────────────────
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dania-cart") || "[]");
    } catch {
      return [];
    }
  });

  // ── Runtime state ─────────────────────────────────────────
  const [api, setApi] = useState(null);
  const [page, setPage] = useState("home");
  const [selProd, setSelProd] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toastState, setToastState] = useState(null);
  const [quickViewProd, setQuickViewProd] = useState(null);

  // ── Checkout state ────────────────────────────────────────
  const [showCheckout, setShowCheckout] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
  });
  const [custErr, setCustErr] = useState("");

  // ── Build API once on mount ───────────────────────────────
  useEffect(() => {
    setApi(
      makeAPI(
        STORE.firebase.projectId,
        STORE.firebase.apiKey,
        STORE.firebase.storageBucket,
      ),
    );
  }, []);

  useEffect(() => {
    if (api) load();
  }, [api]);
  useEffect(() => {
    localStorage.setItem("dania-cart", JSON.stringify(cart));
  }, [cart]);

  // ── Load products ─────────────────────────────────────────
  const load = useCallback(async () => {
    if (!api) return;
    setLoading(true);
    try {
      setProducts(await api.list("products"));
    } catch (e) {
      showToast("Load failed: " + e.message, "error");
    }
    setLoading(false);
  }, [api]);

  // ── Toast ─────────────────────────────────────────────────
  const showToast = useCallback((msg, type = "success") => {
    setToastState({ msg, type });
    setTimeout(() => setToastState(null), 3200);
  }, []);

  // ── Cart actions ──────────────────────────────────────────
  const addToCart = useCallback(
    (product, size, color, qty = 1) => {
      const key = `${product.id}|${size}|${color}`;
      setCart((prev) => {
        const ex = prev.find((i) => i.key === key);
        if (ex)
          return prev.map((i) =>
            i.key === key ? { ...i, qty: i.qty + qty } : i,
          );
        return [...prev, { key, product, size, color, qty }];
      });
      showToast("Added to cart! 🛍️");
    },
    [showToast],
  );

  const rmCart = useCallback(
    (key) => setCart((p) => p.filter((i) => i.key !== key)),
    [],
  );
  const updQty = useCallback(
    (key, qty) =>
      qty < 1
        ? rmCart(key)
        : setCart((p) => p.map((i) => (i.key === key ? { ...i, qty } : i))),
    [rmCart],
  );

  // ── Checkout ──────────────────────────────────────────────
  const openCheckout = useCallback(() => {
    setCustomer({ name: "", phone: "", address: "", city: "" });
    setCustErr("");
    setShowCheckout(true);
  }, []);

  const confirmOrder = useCallback(() => {
    if (!customer.name.trim() || !customer.phone.trim()) {
      setCustErr("Name and phone number are required.");
      return;
    }

    const lines = cart
      .map(
        (i, n) =>
          `${n + 1}. *${i.product.name}*\n   • Size: ${i.size}  |  Colour: ${i.color}  |  Qty: ${i.qty}\n   • ${INR(i.product.price * i.qty)}`,
      )
      .join("\n\n");

    const total = cart.reduce((s, i) => s + i.product.price * i.qty, 0);

    const msg = `🌸 *Order — ${STORE.brand}* 🌸

👤 *Customer Details*
• Name: ${customer.name}
• Phone: ${customer.phone}${customer.address ? `\n• Address: ${customer.address}` : ""}${customer.city ? `\n• City: ${customer.city}` : ""}

🛍 *Items Ordered*

${lines}

${"─".repeat(26)}
*Total: ${INR(total)}*

Kindly confirm availability & delivery 💫`;

    window.open(
      `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
    setShowCheckout(false);
  }, [cart, customer]);

  // ── Navigation ────────────────────────────────────────────
  const [isAdmin, setIsAdmin] = useState(false);
  const nav = useCallback((pg, prod = null) => {
    setPage(pg);
    if (prod !== null) setSelProd(prod);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ── Derived values ────────────────────────────────────────
  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.product.price * i.qty, 0),
    [cart],
  );
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  // ── Render ────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: T.cream, color: T.dark }}>
      {!(page === "admin" && isAdmin) && (
        <Navbar cart={cart} nav={nav} brand={STORE.brand} />
      )}
      <Suspense fallback={<PageLoader />}>
        {page === "home" && (
          <HomePage
            products={products}
            loading={loading}
            onClick={(p) => nav("detail", p)}
            onAdd={addToCart}
            onQuickView={(p) => setQuickViewProd(p)}
          />
        )}
        {page === "detail" && selProd && (
          <DetailPage
            product={selProd}
            onAdd={addToCart}
            onBack={() => nav("home")}
            waNum={STORE.whatsapp}
          />
        )}
        {page === "cart" && (
          <CartPage
            cart={cart}
            onQty={updQty}
            onRemove={rmCart}
            onOrder={openCheckout}
            onBack={() => nav("home")}
          />
        )}
        {page === "admin" && (
          <AdminPage
            products={products}
            api={api}
            firebaseKey={STORE.firebase.apiKey}
            googleClientId={STORE.googleClientId}
            adminEmail={STORE.adminEmail}
            onRefresh={load}
            toast={showToast}
            onBack={() => {
              setIsAdmin(false);
              nav("home");
            }}
            onAuthChange={setIsAdmin}
          />
        )}
        {page === "contact" && (
          <ContactPage api={api} onBack={() => nav("home")} toast={showToast} />
        )}
      </Suspense>

      {toastState && <Toast msg={toastState.msg} type={toastState.type} />}

      {/* ── Quick View Modal ───────────────────────────────── */}
      {quickViewProd && (
        <QuickViewModal
          product={quickViewProd}
          onAdd={addToCart}
          onViewFull={() => {
            nav("detail", quickViewProd);
            setQuickViewProd(null);
          }}
          onClose={() => setQuickViewProd(null)}
        />
      )}

      {/* ── Checkout Modal ─────────────────────────────────── */}
      {showCheckout && (
        <div
          onClick={(e) =>
            e.target === e.currentTarget && setShowCheckout(false)
          }
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(30,13,20,0.55)",
            zIndex: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              background: T.white,
              borderRadius: 24,
              padding: "36px 32px",
              maxWidth: 460,
              width: "100%",
              boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              animation: "pop 0.25s ease",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🛍️</div>
              <h2
                style={{
                  fontFamily: "Playfair Display,serif",
                  color: T.dark,
                  fontSize: 22,
                  margin: "0 0 6px",
                }}
              >
                Almost Done!
              </h2>
              <p style={{ color: T.muted, fontSize: 13.5 }}>
                Enter your details so we can confirm your order
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <FormField
                label="Full Name *"
                value={customer.name}
                onChange={(v) => {
                  setCustomer((c) => ({ ...c, name: v }));
                  setCustErr("");
                }}
                placeholder="Ayesha Khan"
              />
              <FormField
                label="Phone Number *"
                value={customer.phone}
                onChange={(v) => {
                  setCustomer((c) => ({ ...c, phone: v }));
                  setCustErr("");
                }}
                placeholder="03001234567"
                type="tel"
              />
              <FormField
                label="Delivery Address"
                value={customer.address}
                onChange={(v) => setCustomer((c) => ({ ...c, address: v }))}
                placeholder="House 5, Street 3, Block B..."
              />
              <FormField
                label="City"
                value={customer.city}
                onChange={(v) => setCustomer((c) => ({ ...c, city: v }))}
                placeholder="Lahore"
              />
            </div>

            {custErr && (
              <p
                style={{
                  color: T.err,
                  fontSize: 12.5,
                  marginTop: 10,
                  textAlign: "center",
                }}
              >
                ⚠ {custErr}
              </p>
            )}

            <div
              style={{
                background: T.blush,
                borderRadius: 12,
                padding: "12px 16px",
                margin: "18px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 13, color: T.mid }}>
                {cartCount} item{cartCount !== 1 ? "s" : ""}
              </span>
              <span style={{ fontWeight: 800, color: T.p, fontSize: 16 }}>
                {INR(cartTotal)}
              </span>
            </div>

            <button
              onClick={confirmOrder}
              className="btn-bounce"
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: 50,
                border: "none",
                background: "#25D366",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                boxShadow: "0 5px 18px rgba(37,211,102,0.35)",
                fontFamily: "Jost,sans-serif",
                marginBottom: 10,
              }}
            >
              <svg
                width={19}
                height={19}
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Confirm & Send to WhatsApp
            </button>

            <button
              onClick={() => setShowCheckout(false)}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: 50,
                border: `1.5px solid ${T.brd}`,
                background: "transparent",
                color: T.muted,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "Jost,sans-serif",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ── Footer ───────────────────────────────────────────── */}
      <Footer
        brand={STORE.brand}
        waNum={STORE.whatsapp}
        onCategoryClick={() => nav("home")}
      />
    </div>
  );
}
