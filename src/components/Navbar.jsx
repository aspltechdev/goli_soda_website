
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Business Models", href: "#models" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("navbar-menu-open", menuOpen);

    return () => {
      document.body.classList.remove("navbar-menu-open");
    };
  }, [menuOpen]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Detect currently visible section
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length) {
          setActiveLink(`#${visibleSections[0].id}`);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavigation = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
  };

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <div className="navbar-container">

        {/* BRAND */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={() => handleNavigation("#home")}
          aria-label="Goli Soda Business Consultancy Home"
        >
          <span className="navbar-logo-wrap">
            <img
              src={logo}
              alt="Goli Soda"
              className="navbar-logo-image"
            />
          </span>

          <span className="navbar-brand-text">
            <strong>
              GOLI <span>SODA</span>
            </strong>

            <small>BUSINESS CONSULTANCY</small>
          </span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={`navbar-menu-toggle ${
            menuOpen ? "is-open" : ""
          }`}
          onClick={toggleMenu}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="navbar-navigation"
        >
          {menuOpen ? (
            <X size={23} strokeWidth={2} />
          ) : (
            <Menu size={23} strokeWidth={2} />
          )}
        </button>

        {/* NAVIGATION */}
        <nav
          id="navbar-navigation"
          className={`navbar-navigation ${
            menuOpen ? "active" : ""
          }`}
          aria-label="Main navigation"
          aria-hidden={window.innerWidth <= 980 && !menuOpen}
        >
          <div className="navbar-links">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`navbar-link ${
                  activeLink === link.href ? "is-active" : ""
                }`}
                style={{
                  "--nav-index": index,
                }}
                onClick={() => handleNavigation(link.href)}
                tabIndex={
                  window.innerWidth <= 980 && !menuOpen
                    ? -1
                    : 0
                }
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="navbar-cta"
            onClick={() => handleNavigation("#contact")}
            tabIndex={
              window.innerWidth <= 980 && !menuOpen ? -1 : 0
            }
          >
            <span>Let’s Talk</span>

            <span className="navbar-cta-icon">
              <ArrowUpRight
                size={17}
                strokeWidth={2.3}
              />
            </span>
          </a>
        </nav>
      </div>

      {/* MOBILE BACKDROP */}
      <button
        type="button"
        className={`navbar-backdrop ${
          menuOpen ? "visible" : ""
        }`}
        aria-label="Close navigation menu"
        onClick={() => setMenuOpen(false)}
        tabIndex={menuOpen ? 0 : -1}
        aria-hidden={!menuOpen}
      />
    </header>
  );
}

export default Navbar;
