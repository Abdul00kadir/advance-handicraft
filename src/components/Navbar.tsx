"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  FileText,
  Layers,
  Phone,
} from "lucide-react";
import { SITE } from "@/data/site";

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="2"
        stroke={light ? "#E5C68C" : "#B8863B"}
        strokeWidth="1.4"
        strokeOpacity={light ? "0.8" : "0.9"}
      />
      <path
        d="M9 26L15.2 10H17.8L24 26M11.6 20H21.4"
        stroke={light ? "#FAF7F2" : "#0A4338"}
        strokeWidth="1.7"
        strokeLinecap="square"
      />
      <path
        d="M25 10V26M21.5 18H28"
        stroke={light ? "#E5C68C" : "#B8863B"}
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isProductsActive =
    pathname.startsWith("/products") || pathname.startsWith("/gift-catalog");

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          mobileOpen
            ? "bg-cream border-b border-border-soft"
            : scrolled
              ? "bg-cream/95 backdrop-blur-md border-b border-border-soft shadow-[0_1px_12px_rgba(31,36,33,0.04)]"
              : "bg-cream/95 backdrop-blur-sm border-b border-border-soft/80"
        }`}
      >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-sm"
        >
          <BrandMark />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-serif text-[20px] font-semibold tracking-tight text-charcoal transition-colors group-hover:text-sage-dark sm:text-[25px]">
              {SITE.name}
            </span>
            <span className="mt-0.5 truncate text-[9px] font-medium uppercase tracking-[0.2em] text-text-muted sm:text-[10px] sm:tracking-[0.22em]">
              Moradabad · Est. {SITE.established}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <Link
            href="/"
            className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
              pathname === "/"
                ? "text-sage-dark"
                : "text-charcoal/80 hover:text-charcoal"
            }`}
          >
            Home
            {pathname === "/" && (
              <span className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-sage" />
            )}
          </Link>

          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((open) => !open)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`relative flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                isProductsActive
                  ? "text-sage-dark"
                  : "text-charcoal/80 hover:text-charcoal"
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-sage" : "text-metallic"
                }`}
              />
              {isProductsActive && (
                <span className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-sage" />
              )}
            </button>

            {/* Dropdown Panel */}
            <div
              role="menu"
              className={`absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                dropdownOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-sm border border-border-soft bg-surface shadow-[0_18px_40px_rgba(31,36,33,0.09)]">
                <div className="border-b border-border-soft bg-muted-surface/60 px-4 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
                    Product Portfolios
                  </p>
                </div>
                <div className="p-2">
                  <Link
                    href="/products"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="group flex items-start gap-3.5 rounded-sm p-3 transition-colors hover:bg-sage-tint/70"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-soft bg-cream text-sage transition-colors group-hover:border-sage/30 group-hover:bg-sage group-hover:text-cream">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-charcoal">
                          Galvanized &amp; Steel Products
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-metallic transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage-dark" />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                        GI tubs, cylindrical &amp; doorstep planters in bulk.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/gift-catalog"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="group mt-1 flex items-start gap-3.5 rounded-sm p-3 transition-colors hover:bg-sage-tint/70"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border-soft bg-cream text-sage transition-colors group-hover:border-sage/30 group-hover:bg-sage group-hover:text-cream">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-charcoal">
                          Gift Products
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-metallic transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage-dark" />
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                        View or download the Gift Catalog (PDF &amp; PPTX).
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
              pathname === "/about"
                ? "text-sage-dark"
                : "text-charcoal/80 hover:text-charcoal"
            }`}
          >
            About Us
            {pathname === "/about" && (
              <span className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-sage" />
            )}
          </Link>

          <a
            href={SITE.phoneHref}
            className="ml-2 inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 py-2 text-xs font-semibold tracking-wide text-charcoal transition-colors hover:border-sage hover:bg-sage hover:text-cream"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{SITE.phoneDisplay}</span>
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-soft bg-surface text-charcoal transition-colors hover:border-sage md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      </header>

      {/* Mobile Drawer — rendered outside <header> so backdrop-blur never clips fixed positioning */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-20 bottom-0 z-[60] h-[calc(100dvh-5rem)] border-t border-border-soft bg-cream transition-all duration-300 md:hidden ${
          mobileOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex h-full flex-col justify-between overflow-y-auto px-6 py-8"
        >
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block border-b border-border-soft py-4 font-serif text-2xl font-medium ${
                pathname === "/" ? "text-sage-dark" : "text-charcoal"
              }`}
            >
              Home
            </Link>

            <div className="border-b border-border-soft">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((v) => !v)}
                aria-expanded={mobileProductsOpen}
                className="flex w-full items-center justify-between py-4 font-serif text-2xl font-medium text-charcoal cursor-pointer"
              >
                <span className={isProductsActive ? "text-sage-dark" : ""}>
                  Products
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-sage transition-transform duration-200 ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="mb-4 space-y-2 pl-2">
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-sm border border-border-soft bg-surface px-4 py-3.5 text-sm font-medium text-charcoal"
                  >
                    <span className="flex items-center gap-3">
                      <Layers className="h-4 w-4 text-sage" />
                      Galvanized &amp; Steel Products
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-metallic" />
                  </Link>
                  <Link
                    href="/gift-catalog"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-sm border border-border-soft bg-surface px-4 py-3.5 text-sm font-medium text-charcoal"
                  >
                    <span className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-sage" />
                      Gift Products Catalog
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-metallic" />
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`block border-b border-border-soft py-4 font-serif text-2xl font-medium ${
                pathname === "/about" ? "text-sage-dark" : "text-charcoal"
              }`}
            >
              About Us
            </Link>
          </div>

          <div className="mt-10 rounded-sm border border-border-soft bg-surface p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              Direct Factory Desk
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-sage-dark"
            >
              <Phone className="h-4 w-4" />
              {SITE.phoneDisplay}
            </a>
            <p className="mt-2 text-xs leading-relaxed text-text-muted">
              {SITE.address}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
