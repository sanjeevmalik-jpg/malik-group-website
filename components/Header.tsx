"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { nav, navGroups, site } from "@/lib/site";
import { btnPrimary } from "@/components/ui";

type NavGroup = (typeof navGroups)[number];

const groupedHrefs: ReadonlySet<string> = new Set(navGroups.flatMap((group) => group.items.map((item) => item.href)));
const otherNav = nav.filter((item) => !groupedHrefs.has(item.href));

function current(pathname: string, href: string) {
  if (href === "/communities") {
    return pathname === href || pathname.startsWith("/communities/");
  }
  return pathname === href;
}

const desktopLink =
  "text-sm font-semibold text-navy xl:text-[15px] aria-[current=page]:underline aria-[current=page]:decoration-orange aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8";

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

function NavItem({
  href,
  pathname,
  className,
  children,
}: {
  href: string;
  pathname: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} rel="noopener" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} aria-current={current(pathname, href) ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}

function DropdownMenu({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const ref = useRef<HTMLDivElement>(null);
  const active = group.items.some((item) => current(pathname, item.href));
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
        className={`inline-flex items-center gap-1 text-sm font-semibold text-navy xl:text-[15px] ${
          active ? "underline decoration-orange decoration-2 underline-offset-8" : ""
        }`}
      >
        {group.label}
        <Chevron up={open} />
      </button>
      {open ? (
        <ul
          id={menuId}
          className="absolute left-0 top-full z-50 mt-3 grid w-72 gap-1 rounded-2xl border border-line bg-white p-2 shadow-lg"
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

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const mobileLink =
    "flex min-h-11 items-center rounded-xl px-3 font-semibold text-navy aria-[current=page]:bg-sand";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-8">
        <Link href="/" aria-label="Malik Group home" className="mr-auto shrink-0">
          <Image
            src="/logo-icon-trim.png"
            alt="Malik Group"
            width={649}
            height={580}
            className="h-11 w-auto sm:hidden"
          />
          <Image
            src="/logo-full-trim.png"
            alt="Malik Group"
            width={1102}
            height={305}
            className="hidden h-12 w-auto sm:block md:h-14"
          />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-x-3 xl:gap-x-4 lg:flex">
          {navGroups.map((group) => (
            <DropdownMenu key={group.id} group={group} pathname={pathname} />
          ))}
          {otherNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current(pathname, item.href) ? "page" : undefined}
              className={desktopLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={site.phoneTel}
          aria-label={`Call ${site.phoneDisplay}`}
          className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-semibold text-navy hover:text-orange-deep"
        >
          {site.phoneDisplay}
        </a>
        <a href={site.searchUrl} rel="noopener" className={`${btnPrimary} px-3 sm:px-5`}>
          <span className="sm:hidden">Search</span>
          <span className="hidden sm:inline">Search Homes</span>
        </a>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenPath(open ? null : pathname)}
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
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-11.25rem)] overflow-y-auto border-t border-line bg-white px-4 pb-4 pt-3 lg:hidden">
          <ul className="grid gap-1">
            {navGroups.map((group) => (
              <li key={group.id}>
                <p id={`mobile-${group.id}`} className="px-3 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  {group.label}
                </p>
                <ul aria-labelledby={`mobile-${group.id}`} className="mt-1 mb-1 grid gap-1 border-l-2 border-line pl-2 ml-3">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <NavItem href={item.href} pathname={pathname} className={`${mobileLink} gap-3`}>
                        {"icon" in item ? <ServiceIcon name={item.icon} /> : null}
                        {item.label}
                      </NavItem>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            {otherNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current(pathname, item.href) ? "page" : undefined}
                  className={mobileLink}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/indian-realtor-orlando" className="flex min-h-11 items-center rounded-xl px-3 font-semibold text-navy">
                Indian realtor
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
