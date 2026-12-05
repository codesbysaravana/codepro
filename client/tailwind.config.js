/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "on-background": "#15130F",
        "primary-container": "#E59A12",
        "on-tertiary-fixed": "#001e2d",
        "tertiary-fixed": "#c5e7ff",
        "on-secondary-container": "#3A3426",
        "on-primary-container": "#2A1700",
        "background": "#F4EFE4",
        "surface-container": "#EDE6D3",
        "on-error": "#FFFFFF",
        "outline": "#CFC3A3",
        "on-secondary-fixed": "#1a1b1e",
        "surface-container-low": "#F8F4EA",
        "primary": "#B36B00",
        "on-surface-variant": "#4A4333",
        "surface": "#FBF8F1",
        "surface-tint": "#B36B00",
        "primary-fixed": "#ffddb8",
        "secondary-fixed": "#e3e2e6",
        "on-tertiary-container": "#004966",
        "on-surface": "#15130F",
        "on-tertiary-fixed-variant": "#004c6a",
        "tertiary-fixed-dim": "#7fd0ff",
        "inverse-primary": "#855300",
        "on-primary": "#FFF8EA",
        "inverse-surface": "#15130F",
        "outline-variant": "#DDD2B6",
        "error-container": "#F9DEDC",
        "secondary-fixed-dim": "#c7c6ca",
        "inverse-on-surface": "#F4EFE4",
        "on-primary-fixed": "#2a1700",
        "surface-bright": "#FFFFFF",
        "secondary-container": "#E9E1CD",
        "on-secondary": "#FBF8F1",
        "surface-container-high": "#E9E1CD",
        "on-error-container": "#410E0B",
        "surface-container-highest": "#E1D7BD",
        "on-secondary-fixed-variant": "#46474a",
        "on-tertiary": "#00344a",
        "surface-container-lowest": "#FAF6EC",
        "tertiary-container": "#BDE6F5",
        "primary-fixed-dim": "#ffb95f",
        "surface-dim": "#E8E0CC",
        "tertiary": "#0E6A8A",
        "on-primary-fixed-variant": "#653e00",
        "secondary": "#5A5340",
        "error": "#B3261E",
        "surface-variant": "#EDE6D3"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "base": "4px",
        "container-max": "1280px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "gutter": "20px",
        "xs": "4px",
        "xl": "48px"
      },
      "fontFamily": {
        "label-md": ["Inter", "sans-serif"],
        "code-md": ["JetBrains Mono", "monospace"],
        "display-lg": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "code-sm": ["JetBrains Mono", "monospace"],
        "headline-md": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "display-lg-mobile": ["Inter", "sans-serif"]
      },
      "fontSize": {
        "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.02em", "fontWeight": "500" }],
        "code-md": ["14px", { "lineHeight": "22px", "fontWeight": "400" }],
        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
        "code-sm": ["12px", { "lineHeight": "18px", "fontWeight": "400" }],
        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
        "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }]
      }
    }
  }
}
