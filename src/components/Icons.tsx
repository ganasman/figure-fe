const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const HomeIcon = () => (<svg {...base}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></svg>);
export const CameraIcon = () => (<svg {...base}><path d="M4 8h3l2-3h6l2 3h3v12H4z" /><circle cx="12" cy="13" r="3.5" /></svg>);
export const CloseIcon = () => (<svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>);
export const SparkleIcon = () => (<svg {...base} fill="currentColor" stroke="none"><path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>);
export const BackIcon = () => (<svg {...base}><path d="M15 5l-7 7 7 7" /></svg>);
export const SendIcon = () => (<svg {...base}><path d="M12 19V5M5 12l7-7 7 7" /></svg>);
export const ChatIcon = () => (<svg {...base}><path d="M4 5h16v11H9l-5 4z" /><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" /></svg>);
export const CopyIcon = () => (<svg {...base} width={14} height={14}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></svg>);
export const BarsIcon = () => (<svg {...base} width={14} height={14}><path d="M6 20V11M12 20V5M18 20v-6" /></svg>);