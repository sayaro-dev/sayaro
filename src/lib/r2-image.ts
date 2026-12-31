// Where the site's own images live. Changing the domain? Also update next.config.ts and R2_PUBLIC_URL.
export const R2_URL = "https://pub-2fd5737b8b5948e18294f6dbe6d86647.r2.dev";

// Uploads are stored in R2 as <name>-<timestamp>_<width>.webp, plus these smaller copies of wider images.
const SMALLER_WIDTHS = [480, 960];

export const storedWidths = (fullWidth: number) => [
  ...SMALLER_WIDTHS.filter((width) => width < fullWidth),
  fullWidth,
];

/** The stored copy that best fits `width`, or null when the URL is not one of our converted uploads. */
export function r2ImageUrl(src: string, width: number) {
  const match = src.match(/^(https:\/\/.+-\d{13}_)(\d+)\.webp$/);
  if (!match) return null;
  const widths = storedWidths(Number(match[2]));
  return `${match[1]}${widths.find((stored) => stored >= width) ?? match[2]}.webp`;
}
