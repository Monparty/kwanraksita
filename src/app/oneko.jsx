"use client";

import { useEffect } from "react";

/* Cat that follows the cursor: https://github.com/adryd325/oneko.js (MIT) */
export default function Oneko() {
  useEffect(() => {
    let unmounted = false;
    const removeCat = () => document.getElementById("oneko")?.remove();

    const script = document.createElement("script");
    script.src = "/oneko/oneko.js";
    script.dataset.cat = "/oneko/oneko.gif";
    script.dataset.persistPosition = "false";
    // The script may still run if we unmount while it is loading.
    script.onload = () => unmounted && removeCat();
    document.body.appendChild(script);

    // Removing the cat also stops the script's timer and listeners.
    return () => {
      unmounted = true;
      script.remove();
      removeCat();
    };
  }, []);

  return null;
}
