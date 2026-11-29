import type { CSSProperties, ReactNode } from "react";

import { toBlocks } from "@/lib/prose";

/**
 * A write-up as real paragraphs and lists - see lib/prose for the parsing.
 *
 * `step` hands the block to the scroll stage, so a long description reveals
 * itself in place instead of appearing all at once.
 */
export interface ProseStep {
  at: string;
  fade?: string;
  stagger?: string;
}

export default function Prose({
  text,
  step,
  children,
}: {
  text: string;
  step?: ProseStep;
  children?: ReactNode;
}) {
  const staged = step
    ? {
        "data-step": true,
        "data-at": step.at,
        "data-fade": step.fade ?? "0.05",
        "data-fx": "cascade",
      }
    : {};

  return (
    <div
      className="prose"
      {...staged}
      style={step?.stagger ? ({ "--stagger": step.stagger } as CSSProperties) : undefined}
    >
      {toBlocks(text).map((block, index) =>
        block.kind === "ul" ? (
          <ul key={index} style={{ "--ci": String(index) } as CSSProperties}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={index} style={{ "--ci": String(index) } as CSSProperties}>
            {block.text}
          </p>
        ),
      )}
      {children}
    </div>
  );
}
