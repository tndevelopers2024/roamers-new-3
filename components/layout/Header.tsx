"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  IconMenuDeep,
  IconX,
} from "@tabler/icons-react";
import { site } from "@/data/site";
import { MenuPanel } from "./MenuPanel";
import { items } from "./menuData";
import { cn } from "@/lib/utils";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
  NavbarButton,
} from "@/components/ui/resizable-navbar";

// Shared classes for the full-screen menu.
const curtain =
  "fixed inset-x-0 top-0 z-40 hidden h-dvh transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none lg:block";
/**
 * Site header: see-through and as long as the banner at the top of the page, easing into a
 * shorter frosted white pill once you scroll. (The previous header is kept in Header.prev.tsx.bak.)
 */
export function Header() {
  const [open, setOpen] = useState(false);
  // Desktop full-screen menu, opened by the Menu button.
  const [menu, setMenu] = useState(false);
  // The Andaman page has its own enquiry form; other pages book over WhatsApp.
  const bookHref = usePathname() === "/andaman-group-trip" ? "#enquire" : site.whatsapp;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const onResize = () => window.innerWidth < 1024 && setMenu(false);
    const root = document.documentElement;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menu]);

  return (
    <>
      {/* Full-screen menu (before Navbar, so the header bar stays on top of it): a dark sheet drops
          first with the footer's blue right behind it, then the links rise in one by one. */}
      <div
        aria-hidden
        className={cn(curtain, "bg-pine", menu ? "visible [clip-path:inset(0_0_0_0)]" : "invisible delay-150 [clip-path:inset(0_0_100%_0)]")}
      />
      <div
        id="header-menu"
        className={cn(curtain, "overflow-y-auto bg-lagoon text-white", menu ? "visible delay-150 [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]")}
      >
        <MenuPanel shown={menu} bookHref={bookHref} onNavigate={() => setMenu(false)} />
      </div>

    <Navbar className="fixed top-0">
      {/* Desktop: 1rem wider than the Andaman banner on each side, so the logo and button line up with its edges. */}
      <NavBody
        className={cn(
          "mt-3 w-[min(83rem,calc(100%-1rem))] min-w-0 max-w-none px-4 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-3 [&>a]:justify-self-start transition-[width,background-color,box-shadow] duration-700 ease-[cubic-bezier(0.45,0,0.15,1)] data-scrolled:w-[min(64rem,calc(100%-2rem))] motion-reduce:transition-none",
          menu &&
            "!bg-transparent !shadow-none data-scrolled:w-[min(83rem,calc(100%-1rem))] [&>a_img:last-child]:brightness-0 [&>a_img:last-child]:invert",
        )}
      >
        <NavbarLogo />
        <NavItems items={items} className={cn("static whitespace-nowrap [&>a]:px-2 xl:[&>a]:px-3", menu && "invisible")} />
        <div className="relative z-20 flex shrink-0 items-center gap-3 justify-self-end xl:gap-4">
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="header-menu"
            className={cn(
              "group flex cursor-pointer items-center gap-3 rounded-full px-5 py-2.5 font-display text-base font-semibold transition-colors",
              menu ? "bg-white/25 text-white hover:bg-white/35" : "bg-lagoon text-white hover:bg-lagoon/85",
            )}
          >
            {menu ? "Close" : "Menu"}
            {/* after the word: three stepped lines that turn into a cross while the menu is open */}
            <span aria-hidden className="relative grid size-5 place-items-center">
              <IconMenuDeep
                size={20}
                stroke={2.2}
                className={cn("absolute transition-all duration-500 ease-out-expo motion-reduce:transition-none", menu ? "rotate-90 scale-0 opacity-0" : "group-hover:translate-x-0.5")}
              />
              <IconX
                size={20}
                stroke={2.2}
                className={cn("absolute transition-all duration-500 ease-out-expo motion-reduce:transition-none", menu ? "group-hover:rotate-90" : "-rotate-90 scale-0 opacity-0")}
              />
            </span>
          </button>
        </div>
      </NavBody>

      {/* Mobile */}
      <MobileNav className="mt-2">
        <MobileNavHeader className="px-4">
          <NavbarLogo />
          <MobileNavToggle isOpen={open} onClick={() => setOpen((o) => !o)} />
        </MobileNavHeader>

        <MobileNavMenu isOpen={open} onClose={() => setOpen(false)} className="border border-pine/10 bg-white">
          {items.map((l) => (
            <a
              key={l.name}
              href={l.link}
              onClick={() => setOpen(false)}
              className="block w-full border-b border-pine/10 py-3 font-display text-2xl text-pine"
            >
              {l.name}
            </a>
          ))}
          <div className="flex w-full flex-col gap-3">
            <NavbarButton href={site.whatsapp} variant="dark" className="w-full rounded-full bg-pine py-3 shadow-none">
              Chat on WhatsApp
            </NavbarButton>
            <NavbarButton href={site.phoneHref} variant="primary" className="w-full rounded-full border border-pine/20 bg-white py-3 text-pine shadow-none">
              {site.phone}
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
    </>
  );
}
