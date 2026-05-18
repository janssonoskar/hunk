export const HUNK_DIFF_THEME_NAMES = [
  "graphite",
  "midnight",
  "paper",
  "ember",
  "pierre",
  "pierre-light",
] as const;

export type HunkDiffThemeName = (typeof HUNK_DIFF_THEME_NAMES)[number];
