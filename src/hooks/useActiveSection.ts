"use client";

import { NavLinks } from "@/constants/Navlinks";
import { useEffect, useState } from "react";

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sections = NavLinks.map((link) => {
      const id = link.href.replace("#", "");
      return document.getElementById(id);
    }).filter(Boolean) as HTMLElement[];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      let current = NavLinks[0].href;

      for (const section of sections) {
        if (section.offsetTop <= scrollPosition) {
          current = `#${section.id}`;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return activeSection;
}
