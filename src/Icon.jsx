const paths = {
    spider: <><path d="m12 8 3 3-1.5 4L12 18l-1.5-3L9 11 12 8Z" fill="currentColor" stroke="none"/><path d="m10 10-4-3-2-4m5 9-5-2-3-3m8 7-5 1-3 4m9-3-3 4-1 3m8-13 4-3 2-4m-5 9 5-2 3-3m-8 7 5 1 3 4m-9-3 3 4 1 3"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></>,
    user: <><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
    phone: <path d="M8 3H4.5C1 3 4 13 8 17s12 7 12 3.5V17l-5-2-2 2a12 12 0 0 1-6-6l2-2-1-6Z"/>,
    logout: <><path d="M10 4H4v16h6M9 12h12m-4-4 4 4-4 4"/></>,
    arrow: <path d="M3 12h17m-6-6 6 6-6 6"/>,
    eye: <><path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.7"/></>,
    eyeOff: <><path d="m3 3 18 18M10 6a12 12 0 0 1 2-.2c6.3 0 10 6.2 10 6.2a15 15 0 0 1-3 3.5M6 7.5A15 15 0 0 0 2 12s3.7 6 10 6a11 11 0 0 0 4-.7"/></>,
    warning: <><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5m0 3h.01"/></>,
    refresh: <><path d="M20 11a8 8 0 1 0-2.3 6M20 4v7h-7"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></>,
};
export function Icon({ name, size = 20, className }) {
    return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}
