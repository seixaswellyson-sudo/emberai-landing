import { MotionLink } from "./MotionLink";
import { useEffect, useRef, useState } from "react";
import { List as Menu, X } from "@phosphor-icons/react";
import { EmberMark } from "./EmberMark";

const navLinks = [
  { label: "Features", href: "#trail" },
  { label: "Pricing", href: "#start" },
  { label: "Solutions", href: "#studio" },
  { label: "Resources", href: "#start" },
  { label: "Blog", href: "#start" },
  { label: "Changelog", href: "#start" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const query = window.matchMedia("(min-width: 901px)");
    const onChange = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    query.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      query.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="wordmark" aria-label="EmberAI home">
          <EmberMark size={21} />
          EmberAI
        </a>

        <nav className="primary-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="login" href="#start">
            Log in
          </a>
          <MotionLink className="btn btn-primary" href="#start">
            Sign up free
          </MotionLink>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div className="mobile-nav" id="mobile-nav">
          <nav aria-label="Mobile">
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={close}
                    ref={index === 0 ? firstLinkRef : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-actions">
              <MotionLink className="btn btn-secondary" href="#start" onClick={close}>
                Log in
              </MotionLink>
              <MotionLink className="btn btn-primary" href="#start" onClick={close}>
                Sign up free
              </MotionLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
