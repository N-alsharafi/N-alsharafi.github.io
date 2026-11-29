/** One block of a write-up: a paragraph, or a run of bullets. */
export type Block = { kind: "p"; text: string } | { kind: "ul"; items: string[] };

/**
 * Write-ups come from JSON as plain text: one paragraph per line, "- " runs as
 * a list, blank lines dropped.
 */
export function toBlocks(text: string): Block[] {
  const blocks: Block[] = [];

  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith("- ")) {
      const previous = blocks[blocks.length - 1];
      const item = line.slice(2);
      if (previous?.kind === "ul") previous.items.push(item);
      else blocks.push({ kind: "ul", items: [item] });
      continue;
    }

    blocks.push({ kind: "p", text: line });
  }

  return blocks;
}
