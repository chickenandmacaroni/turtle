// Turtle's seasonal themes. "Auto" picks one from the current month.
//
// colors   -> CSS variables set on <html>
// effect   -> what floats around the home page:
//             emojis: what to draw, motion: "fall" | "rise" | "pop"
// badge    -> little emoji that sits on the turtle logo
// tagline  -> text under the "Turtle" title

export const themes = {
  classic: {
    name: "Classic Turtle",
    badge: "",
    tagline: "slow and steady browses the web.",
    colors: {
      bg: "#0d1f17", "bg-2": "#13291f", panel: "#18352a", line: "#24503d",
      text: "#e6f4ea", muted: "#8fb5a0", accent: "#5fd38d", "accent-2": "#3fae6d",
      shell: "#c49a5a", "glow-1": "#1b4a33", "glow-2": "#12392b", "on-accent": "#08281a",
    },
    effect: null,
  },

  newyear: {
    name: "New Year",
    badge: "🎉",
    tagline: "new year, same steady turtle.",
    colors: {
      bg: "#0c0b1d", "bg-2": "#141331", panel: "#1c1a40", line: "#2f2c5e",
      text: "#f4f1ff", muted: "#a9a3d6", accent: "#f5c542", "accent-2": "#d9a82a",
      shell: "#c79bff", "glow-1": "#2a1f5c", "glow-2": "#3a2a12", "on-accent": "#241a00",
    },
    effect: { emojis: ["🎉", "✨", "🎊", "🥂", "✨"], motion: "fall" },
  },

  valentine: {
    name: "Valentine's",
    badge: "💖",
    tagline: "slow and steady wins hearts.",
    colors: {
      bg: "#1e0b14", "bg-2": "#2a1020", panel: "#36152a", line: "#55223f",
      text: "#ffeef5", muted: "#d9a0b9", accent: "#ff6b9a", "accent-2": "#e94f80",
      shell: "#ffc2d4", "glow-1": "#4a1630", "glow-2": "#2f0f22", "on-accent": "#3a0518",
    },
    effect: { emojis: ["💖", "💕", "💗", "💘"], motion: "rise" },
  },

  lucky: {
    name: "St. Patrick's",
    badge: "🍀",
    tagline: "feeling lucky?",
    colors: {
      bg: "#081a0e", "bg-2": "#0e2615", panel: "#13331d", line: "#1f5130",
      text: "#eafbee", muted: "#94c4a1", accent: "#3ddc5f", "accent-2": "#2bb84a",
      shell: "#f5c542", "glow-1": "#15502a", "glow-2": "#33300c", "on-accent": "#04260d",
    },
    effect: { emojis: ["☘️", "🍀", "☘️", "🪙"], motion: "fall" },
  },

  spring: {
    name: "Spring Bloom",
    badge: "🌸",
    tagline: "blooming slowly, browsing steadily.",
    colors: {
      bg: "#1a1320", "bg-2": "#22192b", panel: "#2c2036", line: "#45344f",
      text: "#fbf0ff", muted: "#c7aecf", accent: "#f7a8d0", "accent-2": "#e68cb9",
      shell: "#a8e6a1", "glow-1": "#3c2547", "glow-2": "#1f3a26", "on-accent": "#3a1028",
    },
    effect: { emojis: ["🌸", "🌼", "🌷", "🌸"], motion: "fall" },
  },

  summer: {
    name: "Summer",
    badge: "🕶️",
    tagline: "beach turtle mode: on.",
    colors: {
      bg: "#06202a", "bg-2": "#0a2b38", panel: "#0f3746", line: "#1a5266",
      text: "#eafaff", muted: "#8ec6d6", accent: "#ffd23f", "accent-2": "#f0b90b",
      shell: "#3fd0d4", "glow-1": "#0e4a5c", "glow-2": "#3d3410", "on-accent": "#2b2000",
    },
    effect: { emojis: ["🫧", "🫧", "🐚", "🌊"], motion: "rise" },
  },

  july: {
    name: "4th of July",
    badge: "🎆",
    tagline: "slow, steady, and free.",
    colors: {
      bg: "#0a1030", "bg-2": "#101840", panel: "#16204f", line: "#26337a",
      text: "#ffffff", muted: "#aab6e8", accent: "#ff4d5e", "accent-2": "#e63546",
      shell: "#6f9bff", "glow-1": "#4a1222", "glow-2": "#15306e", "on-accent": "#ffffff",
    },
    effect: { emojis: ["🎆", "🎇", "⭐", "✨", "🇺🇸"], motion: "pop" },
  },

  halloween: {
    name: "Halloween",
    badge: "🎃",
    tagline: "trick or treat, browse on fleet feet.",
    colors: {
      bg: "#120a16", "bg-2": "#1b0f20", panel: "#24142b", line: "#3d2148",
      text: "#fff2e6", muted: "#c4a3c9", accent: "#ff7a1a", "accent-2": "#e8620a",
      shell: "#a45cff", "glow-1": "#3a1450", "glow-2": "#4a1f05", "on-accent": "#2b1000",
    },
    effect: { emojis: ["🦇", "👻", "🎃", "🕸️", "🦇"], motion: "rise" },
  },

  autumn: {
    name: "Autumn",
    badge: "🍂",
    tagline: "falling for the web.",
    colors: {
      bg: "#1c1209", "bg-2": "#26180c", panel: "#321f10", line: "#523419",
      text: "#fff3e6", muted: "#d4ad86", accent: "#f28c28", "accent-2": "#d9731a",
      shell: "#d9542c", "glow-1": "#4f2a0e", "glow-2": "#3a1a10", "on-accent": "#2e1400",
    },
    effect: { emojis: ["🍂", "🍁", "🍂", "🍃"], motion: "fall" },
  },

  snow: {
    name: "Snow Day",
    badge: "❄️",
    tagline: "let it snow, let it load.",
    colors: {
      bg: "#0a1626", "bg-2": "#0f1f35", panel: "#152944", line: "#244266",
      text: "#f0f8ff", muted: "#9dbbd9", accent: "#8fd8ff", "accent-2": "#5fc0f5",
      shell: "#ffffff", "glow-1": "#1c3a63", "glow-2": "#12304a", "on-accent": "#06243a",
    },
    effect: { emojis: ["❄️", "❅", "❆", "•", "•"], motion: "fall" },
  },
};

// Month (0 = January) -> theme id
export const monthThemes = [
  "newyear",   // Jan
  "valentine", // Feb
  "lucky",     // Mar
  "spring",    // Apr
  "spring",    // May
  "summer",    // Jun
  "july",      // Jul
  "summer",    // Aug
  "classic",   // Sep
  "halloween", // Oct
  "autumn",    // Nov
  "snow",      // Dec
];

export const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function themeForMonth(date = new Date()) {
  return monthThemes[date.getMonth()];
}

// Which months use a theme, e.g. "Oct, Nov"
export function monthsFor(id) {
  return monthThemes
    .map((t, i) => (t === id ? monthNames[i] : null))
    .filter(Boolean)
    .join(", ");
}

export function applyTheme(id) {
  const theme = themes[id] ?? themes.classic;
  const root = document.documentElement;
  for (const [key, value] of Object.entries(theme.colors)) {
    root.style.setProperty(`--${key}`, value);
  }
  // Translucent accent shades used for focus rings and glows.
  root.style.setProperty("--accent-soft", hexToRgba(theme.colors.accent, 0.15));
  root.style.setProperty("--accent-glow", hexToRgba(theme.colors.accent, 0.25));
  root.dataset.theme = id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.colors["bg-2"]);
}

function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
