import { useState } from "react";
import { T } from "../lib/constants";
import { ch } from "../lib/constants";
import { INR } from "../lib/utils";
import { Ico } from "./Icons";

export default function QuickViewModal({ product, onAdd, onViewFull, onClose }) {
  const [selSize,  setSelSize]  = useState(product.sizes?.[0]  || "");
  const [selColor, setSelColor] = useState(product.colors?.[0] || "");
  const [imgIdx,   setImgIdx]   = useState(0);
  const [added,    setAdded]    = useState(false);
  const imgs = product.images || [];
  const disc = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const handleAdd = () => {
    onAdd(product, selSize || "M", selColor || "Default", 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position:"fixed", inset:0, background:"rgba(20,8,14,0.72)", zIndex:900, display:"flex", alignItems:"center", justifyContent:"center", padding:20, backdropFilter:"blur(6px)", animation:"fadeIn 0.2s ease" }}
    >
      <div style={{ background:T.white, borderRadius:26, maxWidth:820, width:"100%", maxHeight:"90vh", overflow:"auto", boxShadow:"0 30px 80px rgba(0,0,0,0.35)", animation:"pop 0.28s ease", display:"grid", gridTemplateColumns:"1fr 1fr", position:"relative" }}>

        {/* Close button */}
        <button onClick={onClose} style={{ position:"absolute", top:16, right:16, zIndex:10, background:T.blush, border:"none", borderRadius:"50%", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:T.mid }}>
          <Ico.X s={16} />
        </button>

        {/* Image side */}
        <div style={{ background:`linear-gradient(145deg,${T.blush},${T.rose})`, borderRadius:"26px 0 0 26px", overflow:"hidden", position:"relative", minHeight:400 }}>
          {imgs[imgIdx]
            ? <img src={imgs[imgIdx]} alt={product.name} style={{ width:"100%", height:"100%", objectFit:"contain" }} />
            : <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100%", color:T.muted }}><Ico.Pkg s={70} /></div>
          }
          {disc > 0 && (
            <div style={{ position:"absolute", top:14, left:14, background:T.p, color:"#fff", padding:"4px 12px", borderRadius:50, fontSize:11, fontWeight:700 }}>{disc}% OFF</div>
          )}
          {imgs.length > 1 && (
            <div style={{ position:"absolute", bottom:12, left:0, right:0, display:"flex", justifyContent:"center", gap:7 }}>
              {imgs.map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  style={{ width:i===imgIdx?22:8, height:8, borderRadius:4, border:"none", background:i===imgIdx?"#fff":"rgba(255,255,255,0.5)", cursor:"pointer", transition:"all 0.2s", padding:0 }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info side */}
        <div style={{ padding:"32px 28px", display:"flex", flexDirection:"column", gap:14, overflowY:"auto" }}>
          <div style={{ fontSize:10.5, color:T.g, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase" }}>{product.category}</div>
          <h2 style={{ fontFamily:"Playfair Display,serif", fontSize:22, color:T.dark, lineHeight:1.3, margin:0 }}>{product.name}</h2>

          {/* Stars */}
          <div style={{ display:"flex", gap:3, alignItems:"center" }}>
            {[1,2,3,4,5].map(i=><Ico.Star key={i} s={13}/>)}
            <span style={{ fontSize:12, color:T.muted, marginLeft:5 }}>Premium Quality</span>
          </div>

          {/* Price */}
          <div style={{ display:"flex", alignItems:"baseline", gap:10 }}>
            <span style={{ fontSize:26, fontWeight:800, color:T.p }}>{INR(product.price)}</span>
            {disc>0 && <span style={{ fontSize:14, color:T.muted, textDecoration:"line-through" }}>{INR(product.originalPrice)}</span>}
          </div>

          {product.description && (
            <p style={{ fontSize:13.5, color:T.muted, lineHeight:1.7, borderTop:`1px solid ${T.brd}`, paddingTop:12 }}>{product.description}</p>
          )}

          {/* Colours */}
          {product.colors?.length > 0 && (
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:T.dark, marginBottom:9 }}>Colour: <span style={{ color:T.p }}>{selColor}</span></div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {product.colors.map(c => (
                  <button key={c} onClick={() => setSelColor(c)}
                    style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 11px", borderRadius:50, border:`2px solid ${selColor===c?T.p:T.brd}`, background:selColor===c?T.blush:"transparent", cursor:"pointer", fontSize:12, fontFamily:"Jost,sans-serif", fontWeight:selColor===c?700:400, color:selColor===c?T.p:T.mid, transition:"all 0.15s" }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:ch(c), border:"1px solid rgba(0,0,0,0.1)" }} />{c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:T.dark, marginBottom:9 }}>Size: <span style={{ color:T.p }}>{selSize}</span></div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelSize(s)}
                    style={{ width:46, height:46, borderRadius:11, border:`2px solid ${selSize===s?T.p:T.brd}`, background:selSize===s?T.p:"transparent", color:selSize===s?"#fff":T.dark, fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Jost,sans-serif", transition:"all 0.15s" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Delivery badge */}
          <div style={{ background:T.blush, borderRadius:12, padding:"10px 14px", display:"flex", alignItems:"center", gap:9 }}>
            <span style={{ fontSize:18 }}>🚚</span>
            <div>
              <div style={{ fontSize:12.5, fontWeight:700, color:T.dark }}>Delivery in 3–5 days</div>
              <div style={{ fontSize:11.5, color:T.muted }}>Nationwide delivery across India</div>
            </div>
          </div>

          {/* Actions */}
          <button onClick={handleAdd} className="btn-bounce"
            style={{ width:"100%", padding:"13px", borderRadius:50, border:"none", background:added?`linear-gradient(135deg,${T.ok},#27AE60)`:`linear-gradient(135deg,${T.pd},${T.p})`, color:"#fff", fontSize:14.5, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:9, fontFamily:"Jost,sans-serif", transition:"background 0.4s" }}>
            {added ? <><Ico.Check s={17}/>Added!</> : <><Ico.Cart s={17}/>Add to Cart</>}
          </button>

          <button onClick={onViewFull}
            style={{ width:"100%", padding:"11px", borderRadius:50, border:`1.5px solid ${T.brd}`, background:"transparent", color:T.mid, fontSize:13.5, fontWeight:600, cursor:"pointer", fontFamily:"Jost,sans-serif", letterSpacing:0.5 }}>
            View Full Details →
          </button>
        </div>
      </div>

      {/* Mobile stack */}
      <style>{`
        @media(max-width:600px){
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}