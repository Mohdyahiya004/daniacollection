// ── Theme Tokens ──────────────────────────────────────────
export const T = {
  p: "#7B1535",
  pd: "#580F26",
  pl: "#9E1D44",
  g: "#C4913A",
  gl: "#E8C97A",
  gs: "#7A5A20",
  cream: "#FDF6EE",
  blush: "#FAE8EE",
  rose: "#F5D0DC",
  white: "#FFFFFF",
  dark: "#1E0D14",
  mid: "#4A2535",
  muted: "#9A7080",
  brd: "#EDD5DE",
  ok: "#1A7A40",
  err: "#B03030",
  card: "#FFFFFF",
  champagne: "#F7E8C8",
  gold2: "#D4AF6A",
};

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const CATS = [
  "All",
  "Lawn Suits",
  "Chiffon",
  "Embroidered",
  "Casual Wear",
  "Formal Wear",
  "Digital Print",
  "Ready to Wear",
  "Unstitched",
  "Kids Wear",
];

export const SHOWCASE_CATS = [
  {
    label: "Bridal Wear",
    emoji: "👰",
    gradient: "linear-gradient(135deg,#7B1535,#C0456A)",
  },
  {
    label: "Party Wear",
    emoji: "✨",
    gradient: "linear-gradient(135deg,#C4913A,#7A5A20)",
  },
  {
    label: "Lawn Suits",
    emoji: "🌿",
    gradient: "linear-gradient(135deg,#2A7D4F,#1E5A38)",
  },
  {
    label: "Chiffon",
    emoji: "🌸",
    gradient: "linear-gradient(135deg,#9B59B6,#6C3483)",
  },
  {
    label: "Embroidered",
    emoji: "🪡",
    gradient: "linear-gradient(135deg,#1E3A5F,#2E6DA4)",
  },
  {
    label: "Formal Wear",
    emoji: "💎",
    gradient: "linear-gradient(135deg,#36454F,#1C2833)",
  },
  {
    label: "Kids Wear",
    emoji: "👧",
gradient: "linear-gradient(135deg,#cdb4db,#ffc8dd)"},];

export const PRESET_COLORS = [
  "Red",
  "Pink",
  "Rose",
  "Maroon",
  "Burgundy",
  "Navy",
  "Blue",
  "Teal",
  "Green",
  "Mint",
  "Emerald",
  "Yellow",
  "Gold",
  "Mustard",
  "Orange",
  "Coral",
  "Peach",
  "Purple",
  "Lavender",
  "Plum",
  "White",
  "Cream",
  "Beige",
  "Black",
  "Grey",
  "Brown",
  "Caramel",
  "Olive",
  "Violet",
  "Turquoise",
  "Crimson",
  "Rust",
];

export const IMG_HEIGHTS = { tall: 380, normal: 300, short: 230 };
export const SIZE_CYCLE = [
  "tall",
  "normal",
  "short",
  "normal",
  "tall",
  "short",
  "normal",
  "tall",
  "normal",
  "short",
  "normal",
  "normal",
];

export const CMAP = {
  red: "#E05252",
  pink: "#F48FB1",
  rose: "#F06292",
  maroon: "#8B1A3A",
  burgundy: "#7B1C3E",
  wine: "#722F37",
  crimson: "#C9173A",
  blue: "#5B9BD5",
  navy: "#1E3A5F",
  "royal blue": "#4169E1",
  teal: "#009688",
  green: "#5CB85C",
  mint: "#7ECFC0",
  olive: "#6B7C3F",
  emerald: "#2A7D4F",
  yellow: "#F4D03F",
  gold: "#C9913A",
  mustard: "#DFAA17",
  orange: "#E07B39",
  coral: "#F08080",
  peach: "#FFCBA4",
  purple: "#9B59B6",
  lavender: "#B39DDB",
  violet: "#7B68EE",
  plum: "#8E4585",
  white: "#F5F5F5",
  cream: "#FFF8F0",
  beige: "#F5E6C8",
  ivory: "#FFFFF0",
  black: "#2C2C2C",
  grey: "#9E9E9E",
  gray: "#9E9E9E",
  charcoal: "#36454F",
  brown: "#795548",
  chocolate: "#5D3317",
  caramel: "#C68642",
  cyan: "#00BCD4",
  turquoise: "#40E0D0",
  rust: "#B7410E",
};

export const ch = (n) => CMAP[n?.toLowerCase()] || "#D4C4CA";

export const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Cormorant+Garamond:wght@300;400;600&family=Jost:wght@300;400;500;600;700&display=swap');

@keyframes spin        { to { transform: rotate(360deg); } }
@keyframes shimmer     { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
@keyframes slideUp     { from{opacity:0;transform:translateX(-50%) translateY(18px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
@keyframes fadeDown    { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
@keyframes pop         { 0%{transform:scale(0.92);opacity:0} 100%{transform:scale(1);opacity:1} }
@keyframes fadeUp      { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn      { from{opacity:0} to{opacity:1} }
@keyframes slideInLeft { from{opacity:0;transform:translateX(-40px)} to{opacity:1;transform:translateX(0)} }
@keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
@keyframes goldPulse   { 0%,100%{box-shadow:0 0 0 0 rgba(196,145,58,0.4)} 50%{box-shadow:0 0 0 12px rgba(196,145,58,0)} }
@keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }

* { box-sizing:border-box; margin:0; padding:0; }
body { font-family:'Jost',sans-serif; -webkit-font-smoothing:antialiased; background:#FDF6EE; }
::-webkit-scrollbar { width:5px; height:5px; }
::-webkit-scrollbar-thumb { background:#C4913A; border-radius:4px; }
input[type=range] { -webkit-appearance:none; height:3px; border-radius:2px; background:#EDD5DE; cursor:pointer; outline:none; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:17px; height:17px; border-radius:50%; background:#7B1535; cursor:pointer; border:2px solid white; box-shadow:0 1px 4px rgba(0,0,0,0.25); }
.card-hover { transition: transform 0.28s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.28s ease; }
.card-hover:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(30,13,20,0.16) !important; }
.btn-bounce:active { transform: scale(0.96); }
.fade-up { animation: fadeUp 0.65s ease both; }
.fade-up-1 { animation: fadeUp 0.65s 0.1s ease both; }
.fade-up-2 { animation: fadeUp 0.65s 0.22s ease both; }
.fade-up-3 { animation: fadeUp 0.65s 0.36s ease both; }
.fade-up-4 { animation: fadeUp 0.65s 0.5s ease both; }
.float { animation: float 4s ease-in-out infinite; }
img { display:block; }

.nav-link-hover {
  position:relative;
  text-decoration:none;
}
.nav-link-hover::after {
  content:'';
  position:absolute;
  bottom:-3px; left:0;
  width:0; height:1.5px;
  background:#C4913A;
  transition: width 0.3s ease;
}
.nav-link-hover:hover::after { width:100%; }

.quick-view-overlay {
  position:absolute; inset:0;
  background:rgba(30,13,20,0.5);
  display:flex; align-items:center; justify-content:center;
  opacity:0; transition:opacity 0.25s ease;
}
.card-hover:hover .quick-view-overlay { opacity:1; }

.cat-card {
  transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease;
  cursor:pointer;
}
.cat-card:hover { transform:translateY(-8px) scale(1.03); box-shadow:0 20px 40px rgba(0,0,0,0.25) !important; }
`;
