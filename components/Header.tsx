"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { nav, navGroups, site } from "@/lib/site";
import { btnPrimary } from "@/components/ui";
import { BrandLogo } from "@/components/BrandLogo";

type NavGroup = (typeof navGroups)[number];

const groupedHrefs: ReadonlySet<string> = new Set(navGroups.flatMap((group) => group.items.map((item) => item.href)));
const otherNav = nav.filter((item) => !groupedHrefs.has(item.href));

function pathOf(href: string) {
  return href.split("#")[0].split("?")[0];
}

// Sections whose child pages should keep their menu item marked as current.
const sectionPaths = ["/communities", "/area-guides"];

function onPath(pathname: string, path: string) {
  if (sectionPaths.includes(path)) return pathname === path || pathname.startsWith(`${path}/`);
  return pathname === path;
}

function current(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return onPath(pathname, pathOf(href));
}

// A plain page link to the page already open does not reload, so send the reader back to its top.
function topIfSamePage(pathname: string, href: string) {
  if (!href.includes("#") && pathOf(href) === pathname) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

function groupIsActive(pathname: string, items: readonly { href: string }[]) {
  return items.some((item) => onPath(pathname, pathOf(item.href)));
}

const desktopLink =
  "inline-flex min-h-11 items-center text-sm font-semibold text-white hover:text-[#f0b27a] xl:text-[15px] aria-[current=page]:underline aria-[current=page]:decoration-orange aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

function ServiceIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-5 w-5 shrink-0 text-navy/70",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  if (name === "bank") {
    return (
      <svg {...common}>
        <path d="M3.5 9.5 12 4l8.5 5.5M5 20.5h14M6.5 10.5v7M10 10.5v7M14 10.5v7M17.5 10.5v7M4 20.5v-1.5h16v1.5" />
      </svg>
    );
  }
  if (name === "house") {
    return (
      <svg {...common}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    );
  }
  if (name === "key") {
    return (
      <svg {...common}>
        <circle cx="8" cy="15" r="3.2" />
        <path d="M10.5 13.2 20 4l-2 4 2 1-3 3" />
      </svg>
    );
  }
  if (name === "truck") {
    return (
      <svg {...common}>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="18" cy="18" r="1.6" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 19h16" />
        <path d="M5 15l4-4 3 3 6-7" />
        <path d="M14 7h4v4" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5V7M16 3.5V7M4 10h16" />
      </svg>
    );
  }
  if (name === "compass") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="m14.8 9.2-1.6 4-4 1.6 1.6-4 4-1.6Z" />
      </svg>
    );
  }
  if (name === "form") {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5Z" />
        <path d="M14 3.5V8h4M9.5 12h5M9.5 15.5h5" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5v-15ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5v-15Z" />
      </svg>
    );
  }
  if (name === "person") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3" />
        <path d="M6.5 19c.8-2.6 2.8-4 5.5-4s4.7 1.4 5.5 4" />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="2.4" />
        <circle cx="16" cy="10" r="2" />
        <path d="M4.8 18c.6-2.2 2.2-3.4 4.2-3.4s3.6 1.2 4.2 3.4" />
        <path d="M13.2 14.8c1.4-.3 2.8.2 3.6 1.6" />
      </svg>
    );
  }
  if (name === "award") {
    return (
      <svg {...common}>
        <circle cx="12" cy="9" r="4.5" />
        <path d="M9.2 13.1 8 20l4-2 4 2-1.2-6.9" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...common}>
        <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
      </svg>
    );
  }
  if (name === "play") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="3" />
        <path d="M10.5 9.5v5l4-2.5-4-2.5Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

function Chevron({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${up ? "rotate-180" : ""}`} aria-hidden="true">
      <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-navy/40" aria-hidden="true">
      <path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-navy/70" aria-hidden="true">
      <path d="M12 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function NavItem({
  href,
  pathname,
  className,
  children,
  onNavigate,
}: {
  href: string;
  pathname: string;
  className: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} rel="noopener" className={className} onClick={onNavigate}>
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      aria-current={current(pathname, href) ? "page" : undefined}
      className={className}
      onClick={() => {
        topIfSamePage(pathname, href);
        onNavigate?.();
      }}
    >
      {children}
    </Link>
  );
}

function DropdownMenu({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const ref = useRef<HTMLDivElement>(null);
  const active = groupIsActive(pathname, group.items);
  const menuId = `${group.id}-menu`;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    function onPointer(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenPath(null);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpenPath(open ? null : pathname)}
        className={`inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-white hover:text-[#f0b27a] xl:text-[15px] ${
          active ? "underline decoration-orange decoration-2 underline-offset-8" : ""
        }`}
      >
        {group.label}
        <Chevron up={open} />
      </button>
      {open ? (
        <ul
          id={menuId}
          className="absolute left-0 top-full z-50 mt-0 grid w-72 gap-1 rounded-2xl border border-line bg-white p-2 shadow-lg"
        >
          {group.items.map((item) => (
            <li key={item.href}>
              <NavItem
                href={item.href}
                pathname={pathname}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-navy hover:bg-sand aria-[current=page]:bg-sand"
              >
                {"icon" in item ? <ServiceIcon name={item.icon} /> : null}
                {item.label}
              </NavItem>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

const mobileRow =
  "flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3.5 text-base font-semibold text-navy";

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const open = openPath === pathname;
  const openGroup = navGroups.find((group) => group.id === mobileSection);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (mobileSection) setMobileSection(null);
      else setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mobileSection]);

  function closeMenu() {
    setMobileSection(null);
    setOpenPath(null);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Top row: logo and brokerage, with phone and email on wider screens. */}
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 sm:gap-3 sm:px-8">
        <Link href="/" aria-label="Sanjeev Malik Real Estate, eXp Realty, home" className="mr-auto shrink-0">
          <BrandLogo />
        </Link>
        <a
          href={site.phoneTel}
          aria-label={`Call ${site.phoneDisplay}`}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold text-navy hover:text-orange-deep"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#a35f2a]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
          </svg>
          <span className="hidden sm:inline">{site.phoneDisplay}</span>
        </a>
        <a
          href={`mailto:${site.email}`}
          className="hidden min-h-11 items-center gap-2 whitespace-nowrap pl-3 text-sm font-semibold text-navy hover:text-orange-deep xl:inline-flex"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#a35f2a]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5" />
          </svg>
          {site.email}
        </a>
        <a href={site.searchUrl} rel="noopener" className={`${btnPrimary} px-3 lg:hidden`}>
          Search
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => {
            setMobileSection(null);
            setOpenPath(open ? null : pathname);
          }}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>
      {/* Navy menu bar, laptops and up. */}
      <div className="hidden bg-navy lg:block">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-8">
          <nav aria-label="Primary" className="flex items-center gap-x-5 xl:gap-x-7">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={desktopLink} onClick={() => topIfSamePage(pathname, "/")}>
              Home
            </Link>
            {navGroups.map((group) => (
              <DropdownMenu key={group.id} group={group} pathname={pathname} />
            ))}
            {otherNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(pathname, item.href) ? "page" : undefined}
                className={desktopLink}
                onClick={() => topIfSamePage(pathname, item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={site.searchUrl}
            rel="noopener"
            className="ml-auto inline-flex min-h-9 items-center gap-2 rounded-lg bg-orange px-4 text-sm font-semibold text-white transition hover:bg-orange-deep"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
            Search Homes
          </a>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-11.25rem)] overflow-y-auto border-t border-line bg-cream px-4 py-4 lg:hidden">
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            {openGroup ? (
              <div>
                <button type="button" className={`${mobileRow} border-b border-line`} onClick={() => setMobileSection(null)}>
                  <span className="inline-flex items-center gap-2">
                    <ChevronLeft />
                    Back
                  </span>
                  <span className="text-sm font-semibold text-navy/50">{openGroup.label}</span>
                </button>
                <ul>
                  {openGroup.items.map((item) => (
                    <li key={item.href} className="border-b border-line last:border-b-0">
                      <NavItem
                        href={item.href}
                        pathname={pathname}
                        className="flex min-h-14 items-center gap-3 px-4 py-3.5 text-base font-semibold text-navy"
                        onNavigate={closeMenu}
                      >
                        {"icon" in item ? <ServiceIcon name={item.icon} /> : null}
                        {item.label}
                      </NavItem>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <ul>
                {navGroups.map((group) => (
                  <li key={group.id} className="border-b border-line">
                    <button type="button" className={mobileRow} aria-expanded={false} onClick={() => setMobileSection(group.id)}>
                      {group.label}
                      <ChevronRight />
                    </button>
                  </li>
                ))}
                {otherNav.map((item) => (
                  <li key={item.href} className="border-b border-line last:border-b-0">
                    <NavItem href={item.href} pathname={pathname} className={mobileRow} onNavigate={closeMenu}>
                      {item.label}
                      <ChevronRight />
                    </NavItem>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a
            href={site.phoneTel}
            aria-label={`Call ${site.phoneDisplay}`}
            className="mt-4 flex min-h-12 items-center justify-center text-base font-semibold text-navy hover:text-orange-deep"
          >
            {site.phoneDisplay}
          </a>
          <a href={site.searchUrl} rel="noopener" className={`${btnPrimary} mt-2 w-full`}>
            Search Homes
          </a>
        </nav>
      ) : null}
    </header>
  );
}
