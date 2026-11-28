"use client";

import { useEffect, useRef, useState } from "react";
import SocialLinks from "./social-links";

const links = [
  { href: "/who-we-serve", label: "Who we serve" },
  { href: "/about", label: "About us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="mobile-menu" ref={menuRef}>
      <button
        ref={triggerRef}
        className={`mobile-menu-toggle${isOpen ? " is-open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span
          className={`mobile-menu-icon${isOpen ? " is-open" : ""}`}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        className="mobile-menu-panel"
        id="mobile-primary-navigation"
        aria-label="Mobile navigation"
        hidden={!isOpen}
      >
        {links.map((link) => (
          <a href={link.href} key={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a
          className="mobile-menu-cta"
          href="/early-access"
          onClick={closeMenu}
        >
          Get early access <span aria-hidden="true">↗</span>
        </a>
        <div className="mobile-menu-footer">
          <div className="mobile-menu-legal">
            <a href="/privacy" onClick={closeMenu}>
              Privacy Policy
            </a>
            <a href="/terms" onClick={closeMenu}>
              Terms of Service
            </a>
          </div>
          <SocialLinks
            className="mobile-menu-social"
            onLinkClick={closeMenu}
          />
        </div>
      </nav>
    </div>
  );
}
