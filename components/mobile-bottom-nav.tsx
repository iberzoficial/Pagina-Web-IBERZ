"use client";

import { ministryLinks } from "@/lib/ministries";
import { mainNavLinks } from "@/lib/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FaCalendarDays,
  FaFacebookMessenger,
  FaHeadphones,
  FaHouse,
  FaShareNodes,
  FaUsers,
  FaXmark,
} from "react-icons/fa6";

type SheetView = "ministerios" | "mas" | null;

const quickLinks = [
  { href: "/#inicio", label: "Inicio", icon: FaHouse },
  { href: "/#medios", label: "Medios", icon: FaHeadphones },
  { href: "/#horarios", label: "Horarios", icon: FaCalendarDays },
] as const;

const moreLinks = mainNavLinks.filter(
  (link) => !quickLinks.some((item) => item.href === link.href),
);

export default function MobileBottomNav() {
  const [sheet, setSheet] = useState<SheetView>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  function closeSheet() {
    setSheet(null);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!sheet) dialog?.close();
    else if (!dialog?.open) dialog?.showModal();
  }, [sheet]);

  // A modal hidden by `md:hidden` would leave the page inert.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onChange = () => desktop.matches && setSheet(null);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheet]);

  return (
    <>
      <nav
        aria-label="Navegación principal móvil"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="shell grid grid-cols-5 pt-1">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2.5 text-[11px] font-medium text-ink-2 transition-colors hover:text-accent"
              >
                <Icon className="text-base" />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() =>
              setSheet((current) => (current === "ministerios" ? null : "ministerios"))
            }
            aria-expanded={sheet === "ministerios"}
            className={`flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2.5 text-[11px] font-medium transition-colors ${
              sheet === "ministerios" ? "bg-accent-pale text-accent" : "text-ink-2 hover:text-accent"
            }`}
          >
            <FaUsers className="text-base" />
            <span>Ministerios</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet((current) => (current === "mas" ? null : "mas"))}
            aria-expanded={sheet === "mas"}
            className={`flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2.5 text-[11px] font-medium transition-colors ${
              sheet === "mas" ? "bg-accent-pale text-accent" : "text-ink-2 hover:text-accent"
            }`}
          >
            <FaShareNodes className="text-base" />
            <span>Más</span>
          </button>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-sheet-title"
        onClose={closeSheet}
        // Content fills the dialog box, so a click targeting the dialog is a backdrop click.
        onClick={(event) => event.target === event.currentTarget && closeSheet()}
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[78vh] w-full max-w-none overflow-y-auto rounded-t-3xl border-0 border-t border-rule bg-paper p-0 text-ink backdrop:bg-deep/60 backdrop:backdrop-blur-[2px] md:hidden"
      >
          <div className="pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-paper px-4 py-4">
              <h2 id="mobile-sheet-title" className="font-display text-lg font-semibold text-ink">
                {sheet === "ministerios" ? "Ministerios" : "Más opciones"}
              </h2>
              <button
                type="button"
                onClick={closeSheet}
                aria-label="Cerrar panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rule text-ink"
              >
                <FaXmark />
              </button>
            </div>

            <div className="space-y-1 px-4 py-3">
              {sheet === "ministerios" &&
                ministryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeSheet}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-paper-2"
                  >
                    {link.label}
                  </Link>
                ))}

              {sheet === "mas" && (
                <>
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeSheet}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-paper-2"
                    >
                      {link.label}
                    </Link>
                  ))}

                  <a
                    href="https://m.me/111972397092155"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeSheet}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-paper hover:bg-accent-dim"
                  >
                    <FaFacebookMessenger />
                    Conectarse
                  </a>
                </>
              )}
            </div>
          </div>
      </dialog>
    </>
  );
}
