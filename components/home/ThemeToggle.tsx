"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// Item 5: split the flat Figma toggle export into an independently
// animatable track + thumb. Track keeps the original gradients/filters;
// the thumb is a separate full-size SVG layer that slides via
// `transform: translateX()`. Wired to next-themes: "on" (thumb right,
// moon visible) = dark mode; "off" (thumb left) = light mode, which is
// also the default for every new visitor.
const TOGGLE_ON_X = 0;
const TOGGLE_OFF_X = -21.76;

export function ThemeToggle() {
  // `theme` is undefined on the very first client render (next-themes
  // hasn't read localStorage into React state yet, even though the actual
  // <html> class is already correct via its blocking inline script) - the
  // `mounted` guard keeps this component's own visual state matching the
  // real default (light / "off") until that first effect runs, so there's
  // no mismatched flash of the thumb jumping position after hydration.
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isOn = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      aria-pressed={isOn}
      onClick={() => setTheme(isOn ? "light" : "dark")}
      data-theme-toggle
      className="relative h-[31px] w-[53.842px] shrink-0 cursor-pointer border-none bg-transparent p-0"
    >
      <span
        className="absolute block"
        style={{ top: "-37.42%", right: "-36.4%", bottom: "-89.03%", left: "-36.4%" }}
      >
        <svg
          width="93.0421"
          height="70.2"
          viewBox="0 0 93.0421 70.2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0"
        >
          <g filter="url(#toggle-shadow)">
            <rect x="19.6" y="11.6" width="53.8421" height="31" rx="15.5" fill="url(#toggle-rim)" />
            <g filter="url(#toggle-inner-shadow)">
              <rect x="20.6859" y="12.6879" width="51.6667" height="28.8246" rx="14.4123" fill="#FE5B2A" />
            </g>
          </g>
          <defs>
            <filter id="toggle-shadow" x="0" y="0" width="93.0421" height="70.2" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
              <feOffset dy="8" />
              <feGaussianBlur stdDeviation="9.8" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.101961 0 0 0 0 0.0705882 0 0 0 0 0.0392157 0 0 0 0.4 0" />
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
              <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
            </filter>
            <filter id="toggle-inner-shadow" x="20.6859" y="12.6879" width="51.6667" height="33.8246" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
              <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_innerShadow" />
              <feOffset dy="5" />
              <feGaussianBlur stdDeviation="3.3" />
              <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.56 0" />
              <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
            </filter>
            <linearGradient id="toggle-rim" x1="46.2491" y1="42.6" x2="46.2491" y2="11.6" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#737373" stopOpacity="0.55" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          width="93.0421"
          height="70.2"
          viewBox="0 0 93.0421 70.2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0"
          style={{
            transform: `translateX(${isOn ? TOGGLE_ON_X : TOGGLE_OFF_X}px)`,
            transition: "transform 280ms ease",
          }}
        >
          <circle cx="57.4011" cy="27.0984" r="13.3246" fill="url(#toggle-thumb-rim)" />
          <circle cx="57.3993" cy="27.1005" r="12.2368" fill="url(#toggle-thumb-texture)" />
          {isOn && (
            <path
              d="M57.8727 21.6909H59.4182V20.1455H60.9636V18.6H56.3273V20.1455H57.8727V21.6909ZM50.1455 32.5091H51.6909V30.9636H50.1455V32.5091ZM51.6909 34.0545H53.2364V32.5091H51.6909V34.0545ZM48.6 30.9636H50.1455V29.4182H51.6909V27.8727H50.1455V26.3273H48.6V30.9636ZM53.2364 35.6H60.9636V34.0545H53.2364V35.6ZM51.6909 30.9636H57.8727V29.4182H51.6909V30.9636ZM60.9636 34.0545H62.5091V32.5091H60.9636V34.0545ZM57.8727 29.4182H59.4182V27.8727H57.8727V29.4182ZM62.5091 32.5091H64.0545V30.9636H62.5091V32.5091ZM59.4182 27.8727H60.9636V21.6909H59.4182V27.8727ZM64.0545 30.9636H65.6V23.2364H64.0545V30.9636ZM60.9636 21.6909H62.5091V20.1455H60.9636V21.6909ZM62.5091 23.2364H64.0545V21.6909H62.5091V23.2364Z"
              fill="#18191B"
            />
          )}
          <defs>
            <linearGradient id="toggle-thumb-rim" x1="57.1292" y1="13.7738" x2="57.4011" y2="40.423" gradientUnits="userSpaceOnUse">
              <stop offset="0.503066" stopColor="white" />
              <stop offset="1" stopColor="#9D9D9D" />
            </linearGradient>
            {/* Restored from the original Figma export: a real pinwheel
                texture, not a "missing image" artifact as I'd first assumed. */}
            <pattern
              id="toggle-thumb-texture"
              patternUnits="userSpaceOnUse"
              patternTransform="matrix(2.9 0 0 2.9 55.9493 25.6505)"
              preserveAspectRatio="none"
              viewBox="0 0 29 29"
              width="1"
              height="1"
            >
              <rect width="14.5" height="14.5" fill="#F4F3F3" />
              <path d="M0 0H14.5L7.07738 7.07738L0 14.5V0Z" fill="#BBB8B8" />
              <rect x="14.5" width="14.5" height="14.5" fill="#D9D9D9" />
              <rect y="14.5" width="14.5" height="14.5" fill="#D9D9D9" />
              <path d="M14.5 14.5H29V29H14.5V14.5Z" fill="#F4F3F3" />
              <path d="M14.5 14.5H29L21.5774 21.5774L14.5 29V14.5Z" fill="#BBB8B8" />
            </pattern>
          </defs>
        </svg>
        {!isOn && (
          <img
            src="/images/hero/theme-toggle-sun.svg"
            alt=""
            className="pointer-events-none absolute h-[19px] w-[19px]"
            style={{
              left: "47.9px",
              top: "17.6px",
              transform: `translateX(${TOGGLE_OFF_X}px)`,
              transition: "transform 280ms ease",
            }}
          />
        )}
      </span>
    </button>
  );
}
