import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  /** Shown on hover (desktop) or long-press (touch) when present, e.g. the on-model photo. */
  altSrc?: string;
  /** Classes for both images (size, object-fit, transitions). */
  className?: string;
};

/**
 * Product card image that swaps to a second photo on hover / long-press.
 * Must sit inside a positioned parent with a `group` class (the card) for hover.
 */
export default function SwapImage({ src, altSrc, className = "", alt = "", ...rest }: Props) {
  const [pressed, setPressed] = useState(false);
  const timer = useRef<number | null>(null);
  const longPressed = useRef(false);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  if (!altSrc) return <img src={src} alt={alt} className={className} {...rest} />;

  const start = () => {
    longPressed.current = false;
    timer.current = window.setTimeout(() => { longPressed.current = true; setPressed(true); }, 320);
  };
  const end = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    setPressed(false);
  };

  return (
    <span
      className="contents"
      onTouchStart={start}
      onTouchEnd={end}
      onTouchMove={end}
      onTouchCancel={end}
      onContextMenu={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        // A long-press is a peek, not a tap: don't follow the card link.
        if (longPressed.current) { e.preventDefault(); e.stopPropagation(); longPressed.current = false; }
      }}
    >
      <img src={src} alt={alt} className={className} {...rest} />
      <img
        src={altSrc}
        alt=""
        aria-hidden="true"
        loading="lazy"
        draggable={false}
        style={{ WebkitTouchCallout: "none" }}
        className={`${className} absolute inset-0 select-none opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${pressed ? "!opacity-100" : ""}`}
      />
    </span>
  );
}
