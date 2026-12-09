const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const HomeIcon = () => (<svg {...base}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>);
export const CameraIcon = () => (<svg {...base}><path d="M4 8h3l2-3h6l2 3h3v12H4z" /><circle cx="12" cy="13" r="3.5" /></svg>);
export const CloseIcon = () => (<svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>);
