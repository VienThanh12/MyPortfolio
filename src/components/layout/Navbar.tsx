"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaBars, FaTimes } from "react-icons/fa";
import LightDarkButton from "../LightDarkButton";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/app/props";
import { garamond } from "@/app/font";

const navLinks = [
  { name: "Home", href: "/#top" },
  { name: "Projects", href: "/#projects" },
  { name: "Certificates", href: "/certificates" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  // The hero already shows the name at the top of the home page
  const showName = pathname !== "/" || isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 200);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = navLinks.map(({ name, href }) => {
    const active = pathname === href || (href === "/#top" && pathname === "/");
    return (
      <Link
        key={name}
        href={href}
        onClick={() => setMenuOpen(false)}
        className={`py-2 transition-colors hover:text-accent ${active ? "font-bold text-accent" : ""}`}
      >
        {name}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-6">
        <Link
          href="/#top"
          className={`mr-auto text-2xl font-semibold ${garamond.className} ${showName ? "" : "invisible"}`}
        >
          {PROFILE.name}
        </Link>

        <nav className="mr-6 hidden gap-8 md:flex">{links}</nav>

        <LightDarkButton />
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute inset-x-0 top-full flex flex-col border-b border-line bg-page px-6 py-4 text-lg shadow-lg md:hidden">
          {links}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
