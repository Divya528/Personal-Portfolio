"use client";

import { useEffect, useState } from "react";
import { booking, navigation, profile } from "@/content/profile";
import { Icon } from "./icon";

/** The sticky top bar: name, three links, two calls to action. On small screens the links fold into a menu. */
export function Header() {
  const [open, setOpen] = useState(false);
  const call = booking();
  const callProps = call.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#home" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-mono text-sm font-semibold text-white">
            {profile.monogram}
          </span>
          <span className="font-display text-[0.9375rem] font-bold tracking-tight">{profile.name}</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-paper hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.resumePath} download={profile.resumeFileName} className="btn btn-sm btn-outline hidden lg:inline-flex">
            <Icon name="download" size={16} />
            Download Resume
          </a>
          <a href={call.href} {...callProps} className="btn btn-sm btn-primary hidden min-[420px]:inline-flex">
            <Icon name="calendar" size={16} />
            Book 15-Min Call
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink hover:bg-paper md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Main, mobile" hidden={!open} className="border-t border-line bg-white md:hidden">
        <ul className="container-page grid gap-1 py-3">
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-[0.9375rem] font-medium text-ink hover:bg-paper">
                {item.label}
              </a>
            </li>
          ))}
          <li className="mt-2 grid gap-2 border-t border-line pt-3">
            <a href={profile.resumePath} download={profile.resumeFileName} onClick={() => setOpen(false)} className="btn btn-outline">
              <Icon name="download" size={16} />
              Download Resume
            </a>
            <a href={call.href} {...callProps} onClick={() => setOpen(false)} className="btn btn-primary">
              <Icon name="calendar" size={16} />
              Book 15-Min Call
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
