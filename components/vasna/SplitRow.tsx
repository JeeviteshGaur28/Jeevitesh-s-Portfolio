import type { HTMLAttributes, ReactNode } from "react";

// Shared left/right frame for every section built on a middle partition.
// The gutter is a fixed 96px column, not a flex gap - measured off the
// Figma source (About Project: left block ends x=673, right block starts
// x=769, an 96px gap centered almost exactly on the 1440 canvas's own
// midpoint, x=720). Centering a fixed gutter inside this shared, evenly
// padded container reproduces that same page-centered gutter automatically.
// Both columns are left-aligned - content sits at its own natural width,
// it doesn't need to fill the column.
//
// Below 1440 the gutter and padding shrink with the screen and below 960
// the two columns stack (data-vs-split / data-vs-split-col in
// app/work/vasna/vasna-responsive.css). Extra data-vs-* hooks pass through.
export function SplitRow({
  left,
  right,
  className = "",
  ...rest
}: {
  left: ReactNode;
  right: ReactNode;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, "className">) {
  return (
    <div data-vs-split="" className={`mx-auto grid max-w-[1440px] grid-cols-[1fr_96px_1fr] px-[149px] ${className}`} {...rest}>
      <div data-vs-split-col="" className="flex flex-col items-start text-left">
        {left}
      </div>
      <div data-vs-split-gutter="" aria-hidden />
      <div data-vs-split-col="" className="flex flex-col items-start text-left">
        {right}
      </div>
    </div>
  );
}
