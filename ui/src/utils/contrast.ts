export const relativeLuminance = (color: string): number | undefined => {
  const raw = color.trim().replace(/^#/, '');
  const hex = raw.length === 3 ? raw.split('').map(c => c + c).join('') : raw;
  if (!/^[0-9a-f]{6}$/i.test(hex)) return undefined;
  const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
};

export const contrastRatio = (foreground: string, background: string): number => {
  const a = relativeLuminance(foreground), b = relativeLuminance(background);
  if (a === undefined || b === undefined) return 0;
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
};

export const contrastingText = (background: string): '#111' | '#fff' =>
  contrastRatio('#111', background) > contrastRatio('#fff', background) ? '#111' : '#fff';
