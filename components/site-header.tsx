"use client";

import ThemeToggle from "@/components/theme-toggle";
import { ministryLinks } from "@/lib/ministries";
import { mainNavLinks } from "@/lib/navigation";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaFacebookMessenger } from "react-icons/fa6";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#inicio");

  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (menuRef.current?.contains(document.activeElement)) {
        menuRef.current.querySelector("button")?.focus();
      }
      setMenuOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = mainNavLinks.map((link) => link.href.replace("/#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-rule bg-paper/80 backdrop-blur-md" : "border-transparent bg-paper"
      }`}
    >
      <nav aria-label="Navegación principal" className="shell relative flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          {/* width/height keep the 16:9 source ratio so object-cover stays sharp. */}
          <Image
            src="/assets/Logo.jpeg"
            alt="Logo IBERZ"
            width={72}
            height={40}
            loading="eager"
            className="h-10 w-10 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="font-display text-lg font-bold leading-none tracking-tight text-ink">
              IBERZ
            </p>
            <p className="truncate text-xs text-ink-2 md:hidden lg:block">El Redentor Zacamil</p>
          </div>
        </Link>

        <div className="hidden items-center gap-3 whitespace-nowrap text-sm font-medium text-ink-2 md:flex lg:gap-7 2xl:gap-10 2xl:text-base">
          {mainNavLinks.map((link) => {
            const isActive = pathname === "/" && activeHash === link.href.replace("/", "");
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`group/link relative py-1 transition-colors hover:text-ink ${
                  isActive ? "text-ink" : ""
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-bloom transition-transform duration-200 ease-out group-hover/link:scale-x-100 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}

          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
            }}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              aria-expanded={menuOpen}
              aria-controls="ministries-menu"
              // detail is 0 for keyboard activation; pointer clicks must not undo the hover open.
              onClick={(event) => setMenuOpen((open) => event.detail > 0 || !open)}
            >
              Ministerios
              <FaChevronDown className={`text-[10px] transition-transform ${menuOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="ministries-menu"
              className={`absolute right-0 top-full z-50 pt-2 transition-[opacity,visibility] duration-150 ${
                menuOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="min-w-[14rem] rounded-lg border border-rule bg-paper py-2">
                {ministryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 text-sm text-ink-2 transition-colors hover:bg-accent-pale hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <a
            href="https://m.me/111972397092155"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-3 font-semibold text-paper transition-colors hover:bg-accent-dim lg:px-4"
          >
            <FaFacebookMessenger aria-hidden />
            <span className="sr-only lg:not-sr-only">Conectarse</span>
          </a>
          <ThemeToggle />
        </div>

        <div className="md:hidden">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
