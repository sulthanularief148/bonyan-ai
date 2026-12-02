"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

/** Mobile-only bar: appears after the hero, hides while the form is on screen. */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const wl = document.getElementById("waitlist");
    let formVisible = false;
    const obs = new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; update(); }, { threshold: 0.05 });
    if (wl) obs.observe(wl);
    function update() { setShow(window.scrollY > window.innerHeight * 0.9 && !formVisible); }
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); obs.disconnect(); };
  }, []);
  return (
    <div className={`sticky-cta fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden ${show ? "show" : ""}`} aria-hidden={!show}>
      <div className="glass flex items-center gap-3 rounded-2xl border border-line p-2 pl-4 shadow-[0_-6px_30px_rgba(15,27,45,.12)]">
        <span className="flex-1 text-[13.5px] leading-tight text-text2"><b className="block text-[14.5px] text-navy">Free early access</b>No payment needed</span>
        <a href="#waitlist" tabIndex={show ? 0 : -1} className="btn btn-navy btn-arrow !min-h-[48px] !px-5 !text-[15px]">Join <Icon name="arrow" size={16} /></a>
      </div>
    </div>
  );
}
