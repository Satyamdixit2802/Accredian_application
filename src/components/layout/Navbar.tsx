"use client";

import { NavLinks } from "@/constants/Navlinks";
import { useActiveSection } from "@/hooks/useActiveSection";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const activeSection = useActiveSection();

  return (
    <header className="flex items-center justify-center">
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 right-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-gray-100 bg-white/95 px-4 shadow-sm backdrop-blur-sm sm:h-20 sm:px-6 lg:px-10"
      >
        <Link href="#home" className="shrink-0">
          <Image src="/logo.webp" alt="Accredian home" width={124} height={32} />
        </Link>

        <ul className="flex max-w-[calc(100%-140px)] items-center gap-1 overflow-x-auto sm:gap-2 lg:max-w-none lg:gap-0">
          {NavLinks.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative mx-2 whitespace-nowrap px-1 py-2 text-[13px] font-medium transition-colors duration-200 sm:mx-3 sm:text-[15px] lg:mx-4 lg:text-[16px] ${
                    isActive
                      ? "font-semibold text-[#2F80ED]"
                      : "text-gray-600 hover:text-[#2F80ED]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute right-0 -bottom-0.5 left-0 mx-auto h-0.5 rounded-full bg-[#2F80ED] transition-all duration-200 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
