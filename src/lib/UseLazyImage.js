import { useState, useEffect, useRef } from "react";

/**
 * Lazy-loads an image only when it enters the viewport.
 * Returns { ref, src, loaded } — attach `ref` to the container element.
 *
 * @param {string} realSrc  - the actual image URL to load
 * @param {string} [placeholder] - optional tiny placeholder shown while loading
 */
export function useLazyImage(realSrc, placeholder = "") {
  const ref = useRef(null);
  const [src, setSrc] = useState(placeholder);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!realSrc) return;

    // If IntersectionObserver isn't supported just load immediately
    if (!("IntersectionObserver" in window)) {
      setSrc(realSrc);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSrc(realSrc);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "200px 0px" }, // start loading 200 px before visible
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [realSrc]);

  return { ref, src, loaded, onLoad: () => setLoaded(true) };
}
