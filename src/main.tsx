import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

/*
 * A page opened before a deploy still runs the previous build. When it then
 * asks for a lazily loaded page chunk that the new deploy replaced, the
 * import fails and the page (or its images) stays blank until a manual
 * refresh. Vite reports that as `vite:preloadError`: reload once to pick up
 * the new build. The timestamp guard prevents a reload loop.
 */
window.addEventListener("vite:preloadError", (event) => {
  const KEY = "laya-chunk-reload-at";
  const last = Number(sessionStorage.getItem(KEY) || 0);
  if (Date.now() - last > 10_000) {
    event.preventDefault();
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
  }
});

createRoot(document.getElementById("root")!).render(<App />);
