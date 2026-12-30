"use client";

import * as React from "react";
import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [overDarkBand, setOverDarkBand] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const darkBands = document.querySelectorAll<HTMLElement>("[data-nav-dark-from]");
      let isOverDark = false;
      darkBands.forEach((el) => {
        const ratio = parseFloat(el.dataset.navDarkFrom || "0.3");
        const rect = el.getBoundingClientRect();
        if (rect.top + rect.height * ratio <= 48 && rect.bottom - 24 >= 48) {
          isOverDark = true;
        }
      });
      setOverDarkBand(isOverDark);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isDark = mounted && theme === "dark";
  const glassMode = isDark || overDarkBand ? "smoke" : "clear";

  return (
    <header className="portfolio-nav-wrap">
      <nav
        className="portfolio-nav"
        aria-label="Main navigation"
        data-scrolled={scrolled ? "" : undefined}
        data-glass={glassMode}
      >
        <div className="portfolio-nav-inner">
          <Link className="portfolio-signature" href="/" aria-label="Aburizal Adi Nugroho, home">
            aan<span>.</span>
          </Link>
          <div className="portfolio-links">
            <Link href="/#about">About</Link>
            <Link href="/#experiences">Experience</Link>
            <Link href="/#projects">Work</Link>
            <Link href="/#articles">Blog</Link>
            <a href="https://github.com/AburizalAN" target="_blank" rel="noreferrer">
              GitHub <RiArrowRightUpLine aria-hidden />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
