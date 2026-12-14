// Single palette, shared by the CSS (variables) and the dithered canvases.
export const palette = {
  ink: '#0c0c0b',
  bone: '#ece6d6',
  ash: '#6b675d',
  // Green with the same contrast on ink as the former orange (5.9:1).
  // To go back to orange: '#ff4b1f'
  signal: '#00a336'
};

export const cssVars = {
  '--ink': palette.ink,
  '--bone': palette.bone,
  '--ash': palette.ash,
  '--signal': palette.signal
};
