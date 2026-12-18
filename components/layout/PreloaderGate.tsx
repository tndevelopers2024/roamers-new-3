"use client";

import { useEffect } from "react";

/** Same rule as the PHP site: remove the loader once the window has loaded. */
export function PreloaderGate() {
  useEffect(() => {
    const el = document.getElementById("preloader");
    if (!el) return;

    const finish = () => {
      window.setTimeout(() => {
        el.classList.add("is-done");
        document.documentElement.dataset.loaded = "true";
        window.dispatchEvent(new Event("roamers:loaded"));
        window.setTimeout(() => el.remove(), 400);
      }, 10);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => window.removeEventListener("load", finish);
  }, []);

  return null;
}
