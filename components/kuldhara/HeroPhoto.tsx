"use client";

import { useEffect, useRef, useState } from "react";

// The hero is one flattened image (the photo with its five small props
// baked in at their Figma spots: public/images/kuldhara/hero.webp, 1774 x
// 886), so it can't arrive in pieces. Until it has fully loaded and
// decoded, a 32px blurred copy holds the space; then the photo fades in
// whole instead of painting top to bottom.
const PLACEHOLDER = "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAQBACdASogABAAPtFWpEuoJKOhsAgBABoJYgCdMoADSyfqOSV+Fs4wAAD+86PSjsjlLUJ03nfkZA97K4ckLRGEQLU7SepZVhR/YfxIXeVgdedZ0kdx15mGLk5M3fQblq13MV506IJJIAAA";

export function HeroPhoto() {
  const ref = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    let live = true;
    const show = () => {
      const decoded = typeof img.decode === "function" ? img.decode() : Promise.resolve();
      decoded.catch(() => {}).then(() => live && setReady(true));
    };
    // it may have loaded before hydration (cached, or a fast connection)
    if (img.complete) show();
    else {
      img.addEventListener("load", show, { once: true });
      img.addEventListener("error", show, { once: true });
    }
    return () => {
      live = false;
      img.removeEventListener("load", show);
      img.removeEventListener("error", show);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 scale-110 bg-cover bg-center blur-[18px]"
        style={{ backgroundImage: `url(${PLACEHOLDER})` }}
      />
      <img
        ref={ref}
        data-kd-hero-photo
        alt="Kuldhara heritage site at sunset, rendered hero visual"
        className={`relative h-full w-full object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none ${ready ? "opacity-100" : "opacity-0"}`}
        src="/images/kuldhara/hero.webp"
        fetchPriority="high"
        decoding="async"
      />
      <noscript>
        <style>{"[data-kd-hero-photo]{opacity:1!important}"}</style>
      </noscript>
    </>
  );
}
