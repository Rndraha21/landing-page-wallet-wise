import { createRoot } from "react-dom/client";
import App from "@app/App";
import { applyTheme, getThemeMode } from "@app/utils/theme";
import { seed, reset } from "./data";
import { Offers } from "./offers";
import "./demo.css";

const root = createRoot(document.getElementById("root")!);
try {
  seed();
  applyTheme(getThemeMode());
  const syncTheme = () =>
    parent.postMessage(
      "demo:" + document.documentElement.dataset.theme,
      location.origin,
    );
  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  syncTheme();
  root.render(
    <>
      <App />
      <Offers />
    </>,
  );
  window.addEventListener("message", (event) => {
    if (
      event.origin !== location.origin ||
      event.source !== parent ||
      event.data !== "demo:reset"
    )
      return;
    reset();
    const url = new URL(location.href);
    url.hash = '';
    url.searchParams.set('reset',String(Date.now()));
    location.replace(url);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.querySelector("dialog[open]"))
      parent.postMessage("demo:exit", location.origin);
  });
} catch {
  root.render(
    <p className="p-6">
      Aktifkan penyimpanan situs di browser untuk menggunakan demo, lalu muat
      ulang halaman ini.
    </p>,
  );
}
