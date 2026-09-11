// src/styles/theme.js
// ============================================
// CENTRALIZED THEME FILE (Light + Dark support)
// Har token ke 2 versions hain: light mode aur dark mode.
// bgPage EK HI jagah define hai — Navbar, Home, About,
// Projects, Contact sab isi ko use karte hain, isliye
// background har page pe SAME rahega.
// ============================================

const theme = {
  // ---------------------------------------------
  // PAGE BACKGROUND (same on every page)
  // ---------------------------------------------
  bgPage:
    "bg-slate-100 dark:bg-gradient-to-br dark:from-[#0f0f0f] dark:via-[#111827] dark:to-[#0f172a]",
    // Footer
bgFooter:
  "bg-gradient-to-br from-[#09090b] via-[#11101a] to-[#1e1633] dark:to-[#0f172a]",

  // Navbar
  bgNav: "bg-white/95 dark:bg-[#0f0f0f]/95",
  bgNavMobileMenu: "bg-white dark:bg-[#0f0f0f]",
  bgButtonLight: "bg-gray-100 dark:bg-white/5",

  // Cards / panels
  bgCard: "bg-gray-200 dark:bg-[#1a1a1a]/80",
  bgCardSolid: "bg-white dark:bg-[#1a1a1a]",
  bgIconBox: "bg-gray-200 dark:bg-white/5",
  bgIconBoxHover: "bg-gray-500 dark:bg-white/[0.03]",
  bgIconBoxHoverActive: "hover:bg-gray-100 dark:hover:bg-white/[0.07]",
  bgInputDark: "bg-gray-50 dark:bg-[#0f0f0f]",
  bgSolidAlt: "bg-white dark:bg-[#0f0f0f]", // social icon buttons (Contact)

  // ---------------------------------------------
  // TEXT COLORS
  // ---------------------------------------------
  textPrimary: "text-gray-900 dark:text-white",
  textSecondary: "text-gray-600 dark:text-gray-400",
  textMuted: "text-gray-500 dark:text-gray-500",
  placeholderText: "placeholder-gray-400 dark:placeholder-gray-600",

  // Accent text (same both modes — blue/purple etc. don't need to shift)
  accentBlue: "text-blue-500",
  accentBlueLight: "text-blue-500 dark:text-blue-400",
  accentPurple: "text-purple-500",
  accentRedDot: "text-red-500",
  accentRed: "text-red-500 dark:text-red-400",
  accentGreen: "text-green-600 dark:text-green-400",
  accentGreen500: "text-green-600 dark:text-green-500",
  accentCyan: "text-cyan-600 dark:text-cyan-400",
  accentYellow: "text-yellow-600 dark:text-yellow-400",
  accentGrayIcon: "text-gray-500 dark:text-gray-300",

  // ---------------------------------------------
  // GRADIENT TEXT (headings) — same both modes
  // ---------------------------------------------
  gradientTextBluePurple:
    "bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent",
  gradientTextBlueToPurple:
    "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent",

  // ---------------------------------------------
  // BUTTONS — same both modes
  // ---------------------------------------------
  btnGradient: "bg-gradient-to-r from-blue-500 to-purple-500 text-white",
  btnSolidBlue: "bg-blue-500 text-white",
  btnSolidBlueHover: "hover:bg-blue-600",

  // ---------------------------------------------
  // BORDERS
  // ---------------------------------------------
  borderNav: " border-b border-gray-200 dark:border-white/10",
  borderWhite10: "border-gray-200 dark:border-white/10",
  borderGray700: "border-gray-200 dark:border-gray-700",
  borderBlueSoft: "border-blue-500/20",
  borderBlueHover: "hover:border-blue-500/30",
  borderBlueHover40: "hover:border-blue-500/40",
  borderBlueStrong: "hover:border-blue-500",
  borderBlueAccent: "border-blue-500/60",
  borderBlueLeft: "border-l-blue-500",

  // ---------------------------------------------
  // GLOW SHAPES — same both modes (only visible on dark bg anyway,
  // but low opacity keeps them subtle on light bg too)
  // ---------------------------------------------
  glowBlue: "bg-blue-500/20",
  glowBlueSoft: "bg-blue-500/10",
  glowPurple: "bg-purple-500/20",
  glowPurpleSoft: "bg-purple-500/10",
  glowBlueFaint: "bg-blue-400/10",
  glowProfileRing: "bg-gradient-to-r from-blue-500/30 to-purple-500/30",

  // ---------------------------------------------
  // BADGES / TAGS
  // ---------------------------------------------
  badgeBg:
    "bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400",
  badgeAvailable:
    "border border-blue-500/20 bg-blue-500/10 text-green-600 dark:text-green-400",

  // ---------------------------------------------
  // STATUS MESSAGES
  // ---------------------------------------------
  successBg:
    "bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400",
  errorBg:
    "bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400",

  // ---------------------------------------------
  // SHADOWS — same both modes
  // ---------------------------------------------
  shadowBlue: "shadow-lg shadow-blue-500/20",
  shadowBlueHover: "hover:shadow-blue-500/30",

  // ---------------------------------------------
  // HOVER GROUPS (Contact social icons)
  // ---------------------------------------------
  hoverWhite: "group-hover:text-gray-900 dark:group-hover:text-white",
  hoverBlueLight: "group-hover:text-blue-500 dark:group-hover:text-blue-400",
  hoverPink: "group-hover:text-pink-500 dark:group-hover:text-pink-400",

  // ---------------------------------------------
  // FORM INPUTS
  // ---------------------------------------------
  inputBase:
    "bg-gray-50 dark:bg-[#0f0f0f] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 focus:outline-none",

  // ---------------------------------------------
  // TRANSITIONS
  // ---------------------------------------------
  transition: "transition-colors duration-300",
  transitionAll: "transition-all duration-300",
};

export default theme;