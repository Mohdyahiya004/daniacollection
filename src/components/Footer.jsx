import { useState } from "react";
import { T } from "../lib/constants";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const QUICK_LINKS = ["New Arrivals","Lawn Suits","Chiffon","Embroidered","Bridal Wear","Formal Wear"];
const SOCIALS = [
  { label:"Instagram", icon:<FaInstagram />, url:"https://www.instagram.com/dania_collection.13" },
  { label:"WhatsApp",  icon:<FaWhatsapp />, url:"#whatsapp" },
  { label:"Facebook",  icon:<FaFacebookF />, url:"#" },
];

export default function Footer({ brand, waNum, onCategoryClick }) {
  const [email, setEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  const handleSub = () => {
    if (!email.includes("@")) return;
    setSubDone(true);
    setEmail("");
  };

  return (
    <footer style={{ background:`linear-gradient(180deg, #1E0D14 0%, #0D0508 100%)`, color:"rgba(255,255,255,0.7)", fontFamily:"Jost,sans-serif" }}>
      {/* Top gold divider */}
      <div style={{ height:2, background:`linear-gradient(90deg, transparent, ${T.g}, ${T.gl}, ${T.g}, transparent)` }} />

      {/* Main footer grid */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"56px 28px 40px", display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))", gap:40 }}>

        {/* Brand column */}
        <div>
          <div style={{ fontFamily:"Playfair Display,serif", fontSize:24, fontWeight:700, color:"#fff", marginBottom:6, letterSpacing:0.5 }}>
            {brand}
          </div>
          <div style={{ fontSize:9.5, letterSpacing:3.5, color:T.gl, textTransform:"uppercase", marginBottom:18, opacity:0.8 }}>
            Premium Fashion
          </div>
          <p style={{ fontSize:13.5, lineHeight:1.75, color:"rgba(255,255,255,0.55)", marginBottom:22, maxWidth:240 }}>
            Crafting timeless elegance for the modern Pakistani woman. Each piece tells a story of heritage and style.
          </p>
          {/* Social icons */}
          <div style={{ display:"flex", gap:10 }}>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer"
                title={s.label}
                style={{ width:40, height:40, borderRadius:12, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, textDecoration:"none", transition:"all 0.22s", cursor:"pointer" }}
                onMouseEnter={e => { e.currentTarget.style.background=`rgba(196,145,58,0.25)`; e.currentTarget.style.borderColor=T.g; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"; }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.g, marginBottom:20 }}>
            Quick Links
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:11 }}>
            {QUICK_LINKS.map(l => (
              <button key={l} onClick={() => onCategoryClick?.(l)}
                style={{ background:"none", border:"none", color:"rgba(255,255,255,0.6)", cursor:"pointer", padding:"0", fontSize:14, textAlign:"left", fontFamily:"Jost,sans-serif", transition:"color 0.2s", display:"flex", alignItems:"center", gap:8 }}
                onMouseEnter={e=>e.currentTarget.style.color=T.gl}
                onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.6)"}
              >
                <span style={{ color:T.g, fontSize:10 }}>✦</span>{l}
              </button>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.g, marginBottom:20 }}>
            Contact Us
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
            {[
              { icon:"📍", text:"India" },
              { icon:"📸", text:"@dania_collection.13" },
              { icon:"🕐", text:"Mon–Sat, 10am–8pm" },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display:"flex", alignItems:"flex-start", gap:10, fontSize:13.5 }}>
                <span style={{ fontSize:16, flexShrink:0 }}>{icon}</span>
                <span style={{ color:"rgba(255,255,255,0.6)", lineHeight:1.5 }}>{text}</span>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href={waNum ? `https://wa.me/${waNum}?text=Hello! I'd like to enquire about your collection 🌸` : "#"}
              target="_blank" rel="noreferrer"
              style={{ marginTop:6, display:"inline-flex", alignItems:"center", gap:8, background:"#25D366", color:"#fff", padding:"10px 18px", borderRadius:50, fontSize:13.5, fontWeight:700, textDecoration:"none", boxShadow:"0 4px 16px rgba(37,211,102,0.3)", transition:"all 0.22s" }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            >
              <span style={{ fontSize:16 }}>💬</span> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:T.g, marginBottom:20 }}>
            Stay Updated
          </div>
          <p style={{ fontSize:13.5, color:"rgba(255,255,255,0.55)", lineHeight:1.65, marginBottom:18 }}>
            Get notified about new arrivals, exclusive deals & styling tips.
          </p>
          {subDone ? (
            <div style={{ background:"rgba(196,145,58,0.15)", border:`1px solid ${T.g}`, borderRadius:14, padding:"16px", textAlign:"center" }}>
              <div style={{ fontSize:22, marginBottom:6 }}>🌸</div>
              <div style={{ fontSize:13.5, color:T.gl, fontWeight:600 }}>Thank you for subscribing!</div>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                onKeyDown={e => e.key==="Enter" && handleSub()}
                style={{ padding:"12px 16px", borderRadius:12, border:"1px solid rgba(255,255,255,0.12)", background:"rgba(255,255,255,0.07)", color:"#fff", fontSize:13.5, outline:"none", fontFamily:"Jost,sans-serif" }}
              />
              <button onClick={handleSub} className="btn-bounce"
                style={{ padding:"12px", borderRadius:12, border:"none", background:`linear-gradient(135deg,${T.g},${T.gs})`, color:"#fff", fontWeight:700, cursor:"pointer", fontSize:14, fontFamily:"Jost,sans-serif", letterSpacing:0.5 }}>
                Subscribe ✦
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", padding:"20px 28px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10, maxWidth:1100, margin:"0 auto" }}>
        <span style={{ fontSize:12.5, color:"rgba(255,255,255,0.35)" }}>
          © {new Date().getFullYear()} {brand}. All rights reserved.
        </span>
        <span style={{ fontSize:12, color:"rgba(255,255,255,0.25)", letterSpacing:0.5 }}>
          Premium Pakistani Fashion ✦ Crafted with love
        </span>
      </div>
    </footer>
  );
}