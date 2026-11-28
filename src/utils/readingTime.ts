export function calculateReadingTime(markdownText: string): number {
  const cleaned = markdownText
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#*_>\-\[\]()!]/g, ' ')
    .trim();

  if (!cleaned) return 1;
  const wordCount = cleaned.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}
