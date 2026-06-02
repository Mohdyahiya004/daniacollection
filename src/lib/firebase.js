// /**
//  * Minimal Firebase REST client (Firestore + Storage).
//  * No SDK required — works entirely over fetch.
//  */
// export function makeAPI(pid, key, bucket) {
//   const FS = `https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents`;
//   const ST = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o`;

//   // ── Firestore value encoders / decoders ──────────────────
//   const enc = (obj) => {
//     const f = {};
//     for (const [k, v] of Object.entries(obj)) {
//       if (v == null) continue;
//       if (typeof v === "string")  f[k] = { stringValue: v };
//       else if (typeof v === "number")  f[k] = { doubleValue: v };
//       else if (typeof v === "boolean") f[k] = { booleanValue: v };
//       else if (Array.isArray(v))
//         f[k] = { arrayValue: { values: v.map((i) => ({ stringValue: String(i) })) } };
//     }
//     return f;
//   };

//   const dec = (doc) => {
//     if (!doc?.fields) return null;
//     const o = { id: doc.name?.split("/").pop(), _ts: doc.createTime || "" };
//     for (const [k, v] of Object.entries(doc.fields)) {
//       if ("stringValue"   in v) o[k] = v.stringValue;
//       else if ("doubleValue"  in v) o[k] = v.doubleValue;
//       else if ("integerValue" in v) o[k] = +v.integerValue;
//       else if ("booleanValue" in v) o[k] = v.booleanValue;
//       else if ("arrayValue"   in v)
//         o[k] = (v.arrayValue.values || []).map((i) => i.stringValue ?? "");
//       else if ("timestampValue" in v) o[k] = v.timestampValue;
//     }
//     return o;
//   };

//   // ── CRUD ─────────────────────────────────────────────────
//   return {
//     /** List all documents in a collection (max 500) */
//     list: async (col) => {
//       const r = await fetch(`${FS}/${col}?key=${key}&pageSize=500`);
//       const d = await r.json();
//       if (d.error) throw new Error(d.error.message);
//       return (d.documents || []).map(dec).filter(Boolean);
//     },

//     /** Add a new document */
//     add: async (col, data) => {
//       const r = await fetch(`${FS}/${col}?key=${key}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ fields: enc(data) }),
//       });
//       const d = await r.json();
//       if (d.error) throw new Error(d.error.message);
//       return dec(d);
//     },

//     /** Update an existing document by ID */
//     update: async (col, id, data) => {
//       const fields = enc(data);
//       const mask = Object.keys(fields)
//         .map((f) => `updateMask.fieldPaths=${encodeURIComponent(f)}`)
//         .join("&");
//       const r = await fetch(`${FS}/${col}/${id}?key=${key}&${mask}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ fields }),
//       });
//       const d = await r.json();
//       if (d.error) throw new Error(d.error.message);
//       return dec(d);
//     },

//     /** Delete a document by ID */
//     del: async (col, id) => {
//       const r = await fetch(`${FS}/${col}/${id}?key=${key}`, { method: "DELETE" });
//       if (!r.ok) throw new Error("Delete failed");
//     },

//     /** Upload a file to Firebase Storage and return its public URL */
//     upload: async (file) => {
// if (!file) throw new Error("Please select an image before saving.");
// const name = `products/${Date.now()}_${file.name.replace(/[^\w.-]/g, "_")}`;      const r = await fetch(`${ST}?name=${encodeURIComponent(name)}&key=${key}`, {
//         method: "POST",
//         headers: { "Content-Type": file.type || "image/jpeg" },
//         body: file,
//       });
//       const d = await r.json();
//       if (d.error) throw new Error(d.error.message);
//       return `${ST}/${encodeURIComponent(name)}?alt=media`;
//     },
//   };
// }

/**
 * Minimal Firebase REST client (Firestore + Storage).
 * No SDK required — works entirely over fetch.
 * Images are stored as base64 strings directly in Firestore.
 */
export function makeAPI(pid, key, bucket) {
  const FS = `https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents`;

  // ── Firestore value encoders / decoders ──────────────────
  const enc = (obj) => {
    const f = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v == null) continue;
      if (typeof v === "string")       f[k] = { stringValue: v };
      else if (typeof v === "number")  f[k] = { doubleValue: v };
      else if (typeof v === "boolean") f[k] = { booleanValue: v };
      else if (Array.isArray(v))
        f[k] = { arrayValue: { values: v.map((i) => ({ stringValue: String(i) })) } };
    }
    return f;
  };

  const dec = (doc) => {
    if (!doc?.fields) return null;
    const o = { id: doc.name?.split("/").pop(), _ts: doc.createTime || "" };
    for (const [k, v] of Object.entries(doc.fields)) {
      if ("stringValue"    in v) o[k] = v.stringValue;
      else if ("doubleValue"   in v) o[k] = v.doubleValue;
      else if ("integerValue"  in v) o[k] = +v.integerValue;
      else if ("booleanValue"  in v) o[k] = v.booleanValue;
      else if ("arrayValue"    in v)
        o[k] = (v.arrayValue.values || []).map((i) => i.stringValue ?? "");
      else if ("timestampValue" in v) o[k] = v.timestampValue;
    }
    return o;
  };

  // ── CRUD ─────────────────────────────────────────────────
  return {
    /** List all documents in a collection (max 500) */
    list: async (col) => {
      const r = await fetch(`${FS}/${col}?key=${key}&pageSize=500`);
      const d = await r.json();
      if (d.error) throw new Error(d.error.message);
      return (d.documents || []).map(dec).filter(Boolean);
    },

    /** Add a new document */
    add: async (col, data) => {
      const r = await fetch(`${FS}/${col}?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields: enc(data) }),
      });
      const d = await r.json();
      if (d.error) throw new Error(d.error.message);
      return dec(d);
    },

    /** Update an existing document by ID */
    update: async (col, id, data) => {
      const fields = enc(data);
      const mask = Object.keys(fields)
        .map((f) => `updateMask.fieldPaths=${encodeURIComponent(f)}`)
        .join("&");
      const r = await fetch(`${FS}/${col}/${id}?key=${key}&${mask}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields }),
      });
      const d = await r.json();
      if (d.error) throw new Error(d.error.message);
      return dec(d);
    },

    /** Delete a document by ID */
    del: async (col, id) => {
      const r = await fetch(`${FS}/${col}/${id}?key=${key}`, { method: "DELETE" });
      if (!r.ok) throw new Error("Delete failed");
    },

    /**
     * "Upload" — images are stored as base64 strings in Firestore.
     * No Firebase Storage needed. compress() already returns base64,
     * so we just return it directly.
     */
    upload: async (file) => {
      // Already a base64 string from compress() — return as-is
      if (typeof file === "string") return file;

      // Fallback: raw File object — convert to base64
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Failed to read image file"));
        reader.readAsDataURL(file);
      });
    },
  };
}