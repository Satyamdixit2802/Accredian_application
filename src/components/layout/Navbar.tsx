'use client'
import React from 'react'
import {NavLinks} from '@/constants/Navlinks'
import Link from "next/link";
import { usePathname } from "next/navigation";

import Image from 'next/image'

const Navbar = () => {
  const pathName = usePathname();
  return (
    <header className="mb-1 flex items-center justify-center">
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50  flex h-20 w-full items-center justify-between border-b-gray-300 px-18 py-2  shadow-2xl bg-white"
      >
        <Link href="/">
          <Image src="/logo.webp" alt="Accredian home" width={124} height={32} />
        </Link>
        <ul className="flex items-center justify-between">
          {NavLinks.map((link) => {
            const isActive =
    link.href === "/"
      ? pathName === "/"
      : pathName.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`mx-4 text-[16px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "border-b-2 border-blue-400 font-semibold text-blue-400"
                      : "hover:text-gray-300"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
