export const THEME_KEY = "theme";
export const PAPER = { light: "#fbfaf8", dark: "#0b0b0a" } as const;

/**
 * Runs inline in <head> before first paint (see app/layout.tsx), so the page
 * never flashes the wrong theme. Kept as a string because it must not wait
 * for any bundle. A saved choice wins; otherwise prefers-color-scheme.
 */
export const themeBootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var s=localStorage.getItem('${THEME_KEY}');var t=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=t;d.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'${PAPER.dark}':'${PAPER.light}');}catch(e){}})();`;

