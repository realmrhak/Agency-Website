import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navItems } from "../lib/data.js";

/**
 * Site header with sticky navbar + mobile drawer + dropdown for Services.
 * Background opacity increases after the user scrolls past 100px.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header
      id="header"
      className={`fixed-top ${scrolled ? "header-scrolled" : ""}`}
    >
      <div className="container d-flex align-items-center justify-content-lg-between">
        <div className="me-auto">
          <Link to="/" aria-label="MJ Programmers home">
            <h3 style={{ color: "white", fontWeight: "bold" }}>
              <span className="footer-span">MJ</span>&nbsp;Programmers
            </h3>
          </Link>
        </div>

        <nav
          id="navbar"
          className={`navbar order-last order-lg-0 ${mobileOpen ? "navbar-mobile" : ""}`}
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.href} className={item.children ? "dropdown" : ""}>
                {item.children ? (
                  <>
                    <Link
                      to={item.href}
                      className={`nav-link scrollto ${isActive(item.href) ? "active" : ""}`}
                      onClick={(e) => {
                        if (mobileOpen) {
                          e.preventDefault();
                          setDropdownOpen((v) => !v);
                        }
                      }}
                    >
                      <span>{item.label} </span>
                    </Link>
                    <ul className={dropdownOpen ? "dropdown-active" : ""}>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link to={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className={`nav-link scrollto ${isActive(item.href) ? "active" : ""}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <i
            className={`bi mobile-nav-toggle ${mobileOpen ? "bi-x" : "bi-list"}`}
            onClick={() => setMobileOpen((v) => !v)}
            role="button"
            tabIndex={0}
            aria-label="Toggle navigation"
          />
        </nav>
      </div>
    </header>
  );
}
