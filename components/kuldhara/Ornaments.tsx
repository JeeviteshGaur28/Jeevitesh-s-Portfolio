import type { HTMLAttributes, ReactNode } from "react";

/**
 * Small decorative elements reused across the page: the line-with-end-dots
 * section dividers, the dot clusters that bookend the "Process" section and
 * the disclaimer bar, and the dot column above "thank you".
 *
 * Figma (1391:1127): dividers are 1172.7 wide, #d9d9d9, 10px end dots and a
 * 2px line starting 14px in; the clusters ("Circles-bohot saare") are 5 x 4
 * dots of 16px in a 143 x 88 box, #d9be93.
 *
 * Extra props (data-kd-* hooks for kuldhara-responsive.css) pass through to
 * the root element.
 */

type Rest = Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">;

export function SectionDivider({
  className = "",
  dotClassName = "bg-[#d9d9d9]",
  lineClassName = "bg-[#d9d9d9]",
  ...rest
}: {
  className?: string;
  dotClassName?: string;
  lineClassName?: string;
} & Rest) {
  return (
    <div data-kd-divider className={`relative mx-auto h-[10px] w-full max-w-[1173px] ${className}`} aria-hidden {...rest}>
      <span className={`absolute left-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full ${dotClassName}`} />
      <span className={`absolute right-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full ${dotClassName}`} />
      <span className={`absolute left-[14px] right-[14px] top-1/2 h-[2px] -translate-y-1/2 rounded-full ${lineClassName}`} />
    </div>
  );
}

// "thank you for viewing till the end" divider (Figma Frame 345): the same
// dots with two lines, 409 and 414 long, leaving a gap for the text.
export function FooterDivider({
  dotClassName = "bg-[#d9d9d9]",
  lineClassName = "bg-[#d9d9d9]",
  children,
}: {
  dotClassName?: string;
  lineClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div data-kd-footer-divider className="relative mx-auto flex h-[26px] w-full max-w-[1173px] items-center justify-center">
      <span className={`absolute left-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full ${dotClassName}`} />
      <span className={`absolute right-0 top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full ${dotClassName}`} />
      <span data-kd-fd-line className={`absolute left-[14px] top-1/2 h-[2px] w-[409px] -translate-y-1/2 rounded-full ${lineClassName}`} />
      <span data-kd-fd-line className={`absolute right-[16px] top-1/2 h-[2px] w-[414px] -translate-y-1/2 rounded-full ${lineClassName}`} />
      {children && <span className="relative">{children}</span>}
    </div>
  );
}

export function DotCluster({
  className = "",
  dotClassName = "bg-[#d9be93]",
  ...rest
}: {
  className?: string;
  dotClassName?: string;
} & Rest) {
  return (
    <div className={`flex h-[88px] w-[143px] flex-col justify-between ${className}`} aria-hidden {...rest}>
      {Array.from({ length: 4 }).map((_, row) => (
        <div key={row} className="flex justify-between">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`h-[16px] w-[16px] rounded-full ${dotClassName}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

// Eight 16px dots, 57px apart (415 tall), between the disclaimer bar and
// "thank you".
export function VerticalDotRow({ dotClassName = "bg-[#d9be93]" }: { dotClassName?: string }) {
  return (
    <div data-kd-vdots className="mx-auto flex h-[415px] w-[16px] flex-col items-center justify-between" aria-hidden>
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className={`h-[16px] w-[16px] rounded-full ${dotClassName}`} />
      ))}
    </div>
  );
}
