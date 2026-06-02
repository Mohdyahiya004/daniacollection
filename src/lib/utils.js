import { useState, useEffect } from "react";
import { CMAP } from "../lib/constants";

/** Format a number as Pakistani Rupees */
export const INR = (n) => `INR ${Number(n).toLocaleString()}`;

/** Resolve a colour name to a hex value */
export const colorHex = (name) => CMAP[name?.toLowerCase()] || "#D4C4CA";

/**
 * Compress an image File → base64 string (saved directly in Firestore)
 * max: longest side in px | quality: 0–1
 */
export const compress = (file, max = 700, quality = 0.75) =>
  new Promise((res) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      let [w, h] = [img.width, img.height];
      if (w > max || h > max)
        w >= h
          ? ((h = Math.round((h * max) / w)), (w = max))
          : ((w = Math.round((w * max) / h)), (h = max));
      const c = document.createElement("canvas");
      [c.width, c.height] = [w, h];
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      res(c.toDataURL("image/jpeg", quality)); // ← base64 string ✅
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });

/** Returns true when viewport width < 680px, reactive to resize */
export function useMobile() {
  const [m, setM] = useState(window.innerWidth < 680);
  useEffect(() => {
    const f = () => setM(window.innerWidth < 680);
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return m;
}