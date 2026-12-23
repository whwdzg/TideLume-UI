import type { ReactNode, SVGProps } from "react";

export type GlyphName =
  | "sun"
  | "moon"
  | "monitor"
  | "chevron-right"
  | "chevron-down"
  | "arrow-up-right"
  | "arrow-right"
  | "sparkles"
  | "droplet"
  | "layers"
  | "play"
  | "pause"
  | "skip-back"
  | "skip-forward"
  | "volume"
  | "list"
  | "settings"
  | "heart"
  | "pen"
  | "eraser"
  | "undo"
  | "redo"
  | "palette"
  | "more"
  | "check"
  | "copy"
  | "book"
  | "code"
  | "github"
  | "wave"
  | "blur"
  | "mouse"
  | "search"
  | "x"
  | "plus"
  | "minus"
  | "info"
  | "alert-triangle"
  | "check-circle"
  | "clock"
  | "sliders"
  | "image"
  | "trash"
  | "grid"
  | "command"
  | "star"
  | "download"
  | "terminal"
  | "shield"
  | "sunset"
  | "pencil-ruler";

const paths: Record<GlyphName, ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="3.7" />
      <path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5" />
    </>
  ),
  moon: <path d="M20.3 14.3A8.5 8.5 0 0 1 9.7 3.7 8.5 8.5 0 1 0 20.3 14.3Z" />,
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M8.5 20h7M12 16.5V20" />
    </>
  ),
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  "arrow-right": <path d="M4 12h15M13 6l6 6-6 6" />,
  sparkles: (
    <>
      <path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3ZM19 14l.7 2.1 2.1.7-2.1.7L19 19.6l-.7-2.1-2.1-.7 2.1-.7L19 14ZM5.3 14l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z" />
    </>
  ),
  droplet: <path d="M12 3.2s6 6.2 6 10.4a6 6 0 0 1-12 0C6 9.4 12 3.2 12 3.2ZM9.3 13.7a2.8 2.8 0 0 0 2.7 2.8" />,
  layers: (
    <>
      <path d="m12 3.5 9 4.7-9 4.7-9-4.7 9-4.7Z" />
      <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.8l8.5 4.2 8.5-4.2" />
    </>
  ),
  play: <path d="M7.5 5.2v13.6a.7.7 0 0 0 1.1.6l10.4-6.8a.7.7 0 0 0 0-1.2L8.6 4.6a.7.7 0 0 0-1.1.6Z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  "skip-back": (
    <>
      <path d="M6 5v14" />
      <path d="M18.5 5.8v12.4a.6.6 0 0 1-1 .5L9 12.4a.6.6 0 0 1 0-1l8.5-6a.6.6 0 0 1 1 .4Z" fill="currentColor" stroke="none" />
    </>
  ),
  "skip-forward": (
    <>
      <path d="M18 5v14" />
      <path d="M5.5 5.8v12.4a.6.6 0 0 0 1 .5l8.5-6.2a.6.6 0 0 0 0-1l-8.5-6a.6.6 0 0 0-1 .3Z" fill="currentColor" stroke="none" />
    </>
  ),
  volume: (
    <>
      <path d="M4 9.5v5h3.5l4.5 3.5v-12L7.5 9.5H4Z" />
      <path d="M15.5 9a4.4 4.4 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11" />
    </>
  ),
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1-2.9 2.9-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21H9.9v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1-2.9-2.9.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3V9.9h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8L4.2 7l2.9-2.9.1.1a1.6 1.6 0 0 0 1.8.3 1.6 1.6 0 0 0 1-1.5V3h4.1v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1L19.9 7l-.1.1a1.6 1.6 0 0 0-.3 1.8 1.6 1.6 0 0 0 1.5 1h.1v4.1H21a1.6 1.6 0 0 0-1.6 1Z" />
    </>
  ),
  heart: <path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z" />,
  pen: (
    <>
      <path d="m4 20 4.2-1L19 8.2 15.8 5 5 15.8 4 20ZM13.8 7l3.2 3.2M15.8 5l1.5-1.5a1.4 1.4 0 0 1 2 0l1.2 1.2a1.4 1.4 0 0 1 0 2L19 8.2" />
    </>
  ),
  eraser: (
    <>
      <path d="m15.6 4.3 4.1 4.1a2 2 0 0 1 0 2.8l-7.7 7.7H8.5l-4.2-4.2a2 2 0 0 1 0-2.8l8.5-8.5a2 2 0 0 1 2.8 0Z" />
      <path d="m9 9.3 6.7 6.7M12 19h8" />
    </>
  ),
  undo: <path d="M8.5 7 4 11.5 8.5 16M4.5 11.5H14a5.5 5.5 0 0 1 0 11h-2" />,
  redo: <path d="M15.5 7 20 11.5 15.5 16M19.5 11.5H10a5.5 5.5 0 0 0 0 11h2" />,
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3h2.1A2.5 2.5 0 0 0 21 12.2 9 9 0 0 0 12 3Z" />
      <circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none" />
      <circle cx="10" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="17" cy="10.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 6.8" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="12" rx="2" />
      <path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" />
    </>
  ),
  book: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5ZM4 19.5A2.5 2.5 0 0 1 6.5 17H20" />,
  code: <path d="m9 7-5 5 5 5M15 7l5 5-5 5M13.5 4l-3 16" />,
  github: <path d="M12 2.7a9.3 9.3 0 0 0-2.9 18.1c.5.1.6-.2.6-.5v-1.8c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.3-1.1.6-1.4-2.1-.2-4.3-1.1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.6 1 2.6 0 3.6-2.2 4.5-4.3 4.7.3.3.6.9.6 1.9v2.7c0 .3.2.6.6.5A9.3 9.3 0 0 0 12 2.7Z" fill="currentColor" stroke="none" />,
  wave: <path d="M2.5 8.2c2.2 0 2.2 2.1 4.3 2.1s2.1-2.1 4.3-2.1 2.2 2.1 4.3 2.1 2.2-2.1 4.3-2.1 2.1 2.1 4.3 2.1M2.5 14.1c2.2 0 2.2 2.1 4.3 2.1s2.1-2.1 4.3-2.1 2.2 2.1 4.3 2.1 2.2-2.1 4.3-2.1 2.1 2.1 4.3 2.1" />,
  blur: (
    <>
      <circle cx="8" cy="8" r="3.4" />
      <circle cx="16" cy="8" r="3.4" />
      <circle cx="12" cy="15" r="4.8" opacity=".55" />
      <path d="M12 2v20M2 12h20" opacity=".4" />
    </>
  ),
  mouse: (
    <>
      <rect x="6.5" y="3" width="11" height="18" rx="5.5" />
      <path d="M12 7v4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  x: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  "alert-triangle": (
    <>
      <path d="M10.3 4.3 2.7 17.5A2 2 0 0 0 4.4 20.5h15.2a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 16.5h.01" />
    </>
  ),
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.7 2.7 5.3-5.8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  sliders: (
    <>
      <path d="M5 6h5M14 6h5M5 12h10M19 12h0M5 18h2M11 18h8" />
      <circle cx="12" cy="6" r="2" />
      <circle cx="17" cy="12" r="2" />
      <circle cx="9" cy="18" r="2" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.4" />
      <path d="m4.5 17 5-5 3.5 3.5 2.3-2.3 4.2 4.2" />
    </>
  ),
  trash: <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5" />,
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  command: <path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  download: <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16" />,
  terminal: <path d="m5 7 5 5-5 5M12 17h7" />,
  shield: <path d="M12 3 4.5 6v5.2c0 4.6 3.2 8.4 7.5 9.8 4.3-1.4 7.5-5.2 7.5-9.8V6L12 3Z" />,
  sunset: (
    <>
      <path d="M3 18h18M5 21h14M7.5 18a4.5 4.5 0 0 1 9 0M12 4v4M4.9 8.6l2.4 2.4M19.1 8.6l-2.4 2.4" />
    </>
  ),
  "pencil-ruler": (
    <>
      <path d="m4 20 3.6-.8L19 7.8 16.2 5 4.8 16.4 4 20ZM14.2 7l2.8 2.8M4 4h5" />
    </>
  ),
};

export interface GlyphProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: GlyphName;
  size?: number;
}

export function Glyph({ name, size = 18, ...rest }: GlyphProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
