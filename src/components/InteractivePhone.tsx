import { useEffect, useRef, useState } from "react";
import {
  BatteryFull,
  Maximize2,
  RotateCcw,
  Signal,
  Wifi,
  X,
} from "lucide-react";
import { APK_FILENAME } from "../constants";
import "./interactive-phone.css";

export function InteractivePhone({
  expanded,
  setExpanded,
}: {
  expanded: boolean;
  setExpanded: (value: boolean) => void;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const confirm = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (
        e.origin !== location.origin ||
        e.source !== frame.current?.contentWindow
      )
        return;
      if (e.data === "demo:exit") setExpanded(false);
      if (e.data === "demo:dark" || e.data === "demo:light")
        setTheme(e.data.slice(5));
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [setExpanded]);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.activeElement;
    const siblings: Element[] = [];
    for (
      let node: Element | null = holder.current;
      node && node !== document.body;
      node = node.parentElement
    ) {
      for (const el of node.parentElement!.children)
        if (el !== node && !el.hasAttribute("inert")) {
          el.setAttribute("inert", "");
          siblings.push(el);
        }
    }
    close.current?.focus({ preventScroll: true });
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !confirm.current?.open) setExpanded(false);
    }
    window.addEventListener("keydown", escape);
    return () => {
      siblings.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", escape);
      if (previous instanceof HTMLElement)
        previous.focus({ preventScroll: true });
    };
  }, [expanded, setExpanded]);

  return (
    <div
      ref={holder}
      className="demo-slot"
      onPointerMove={(e) => {
        if (active || expanded || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--yaw",
          `${-10 + 8 * ((e.clientX - box.left) / box.width - 0.5)}deg`,
        );
        e.currentTarget.style.setProperty(
          "--pitch",
          `${5 - (8 * (e.clientY - box.top)) / box.height}deg`,
        );
      }}
    >
      <div
        role={expanded ? "dialog" : "group"}
        aria-modal={expanded || undefined}
        aria-label="Demo interaktif Wallet Wise"
        className={`demo-stage ${expanded ? "is-large" : ""} ${active ? "is-active" : ""}`}
        onClick={(e) => {
          if (expanded && e.target === e.currentTarget) setExpanded(false);
        }}
      >
        <div
          className="demo-device"
          data-theme={theme}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setActive(true);
          }}
          onPointerLeave={() => {
            if (document.activeElement !== frame.current) setActive(false);
          }}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
        >
          <div className="demo-glass">
            <div className="demo-status" aria-hidden="true">
              <b>9:41</b>
              <span />
              <div>
                <Signal size={13} />
                <Wifi size={13} />
                <BatteryFull size={16} />
              </div>
            </div>
            <div className="demo-window">
              {!ready && (
                <div className="demo-loader" role="status">
                  Membuka Wallet Wise…
                </div>
              )}
              <iframe
                ref={frame}
                loading="lazy"
                title="Coba aplikasi Wallet Wise"
                src={`${import.meta.env.BASE_URL}demo/index.html?apk=${encodeURIComponent(APK_FILENAME)}`}
                onLoad={() => setReady(true)}
              />
              <button
                className="demo-touch"
                type="button"
                aria-label="Buka demo layar penuh"
                onClick={() => setExpanded(true)}
              />
            </div>
            <div className="demo-gesture" />
          </div>
        </div>
        <div className="demo-bar">
          <button
            ref={close}
            type="button"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <X size={16} />
                Keluar demo
              </>
            ) : (
              <>
                <Maximize2 size={15} />
                Perbesar
              </>
            )}
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={() => confirm.current?.showModal()}
          >
            <RotateCcw size={15} />
            Reset demo
          </button>
        </div>
        <p className="demo-caption">Data demo tersimpan di browser ini.</p>
        <dialog
          ref={confirm}
          className="demo-confirm"
          aria-labelledby="reset-heading"
        >
          <h3 id="reset-heading">Reset demo?</h3>
          <p>
            Semua perubahan di demo ini akan dihapus dan data contoh akan
            dikembalikan.
          </p>
          <div>
            <button type="button" onClick={() => confirm.current?.close()}>
              Batal
            </button>
            <button
              type="button"
              onClick={() => {
                confirm.current?.close();
                frame.current?.contentWindow?.postMessage(
                  "demo:reset",
                  location.origin,
                );
              }}
            >
              Ya, reset
            </button>
          </div>
        </dialog>
      </div>
    </div>
  );
}
