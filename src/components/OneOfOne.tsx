import { HAND_CUT_NAME, oneOfOneCopy } from "@/data/products";

/** Sofisticated Anarchy exclusivity block (SA tab + SA product pages). */
export default function OneOfOne({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <div className={`border-l-4 border-blood p-5 md:p-6 ${light ? "bg-black text-white" : "bg-card"}`}>
      <p className="font-display text-[11px] tracking-[0.45em] text-blood mb-3">✦ {oneOfOneCopy.title}</p>
      <p className="text-sm leading-relaxed opacity-90">{oneOfOneCopy.body}</p>
      <p className="text-sm leading-relaxed opacity-90 mt-3">
        <span className="font-graffiti text-blood text-lg mr-1">{HAND_CUT_NAME}.</span>
        {oneOfOneCopy.handCut.replace(`${HAND_CUT_NAME} goes further: `, "")}
      </p>
    </div>
  );
}

export function EditionBadge({ edition, className = "" }: { edition?: string; className?: string }) {
  if (!edition) return null;
  return (
    <span className={`font-display text-[9px] tracking-[0.3em] px-2 py-1 bg-white text-blood border border-blood ${className}`}>
      EDITION: {edition.toUpperCase()}
    </span>
  );
}
