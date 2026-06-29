"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { brand, navLinks } from "@/lib/data";
import Magnetic from "../ui/Magnetic";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 120], [0, 0.92]);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <motion.nav
      style={{ backgroundColor: useTransform(bgOpacity, (o) => `rgba(5,5,5,${o})`) }}
      className={`fixed left-0 top-0 z-50 w-full transition-shadow duration-500 ${
        scrolled ? "shadow-[0_1px_0_rgba(212,175,55,0.12)]" : ""
      }`}
    >
      <div className="shell flex h-20 items-center justify-between backdrop-blur-md">
        {/* Logo */}
        <a href="#home" className="group flex flex-col leading-none">
          <span className="font-display text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-gold">
            {brand.name}
          </span>
          <span className="eyebrow -mt-0.5 text-[0.6rem]">{brand.tagline}</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative font-sans text-[0.84rem] font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Magnetic strength={0.3}>
          <a href="#contact" className="btn-gold">
            Join Now
          </a>
        </Magnetic>
      </div>
    </motion.nav>
  );
}
