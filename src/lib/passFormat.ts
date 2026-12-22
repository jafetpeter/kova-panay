export function buildSerialBars(code: string, count = 32): number[] {
  const safeCode = (code || 'KV-0000').trim() || 'KV-0000';
  let seed = 2166136261;
  for (let i = 0; i < safeCode.length; i++) {
    seed ^= safeCode.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  const bars: number[] = [];
  for (let i = 0; i < count; i++) {
    seed ^= i + 0x9e3779b9;
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507);
    const width = (Math.abs(seed) % 4) + 1;
    bars.push(width);
  }
  return bars;
}

export function wrapCanvasText(
  text: string,
  maxCharsPerLine: number,
  maxLines = 2
): string[] {
  const cleaned = (text || '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return ['—'];

  const limit = Math.max(4, maxCharsPerLine);
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= limit) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      if (lines.length === maxLines) {
        const last = lines[maxLines - 1];
        lines[maxLines - 1] =
          last.length >= limit ? `${last.slice(0, limit - 1)}…` : `${last}…`;
        return lines;
      }
      current = word.length > limit ? word.slice(0, limit) : word;
    } else {
      lines.push(word.slice(0, limit));
      if (lines.length === maxLines) {
        if (word.length > limit || i < words.length - 1) {
          lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, limit - 1)}…`;
        }
        return lines;
      }
      current = '';
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.slice(0, maxLines);
}
