"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="
      py-12
      bg-gray-50 dark:bg-zinc-950
      border-t border-gray-200 dark:border-zinc-800
      relative overflow-hidden
      transition-colors duration-500
      "
    >
      {/* Ambient Glow */}
      <div
        className="
        absolute top-0 left-1/2
        -translate-x-1/2
        w-[500px] h-[300px]
        bg-red-600/5 dark:bg-red-600/10
        blur-3xl
        pointer-events-none
        "
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div
          className="
          flex flex-col md:flex-row
          justify-between items-center
          gap-8
          "
        >
          {/* Logo */}
          <div className="flex items-center gap-3 group">
            
            <div
              className="
              relative
              transition-transform duration-300
              group-hover:scale-110
              "
            >
              <Image
                src="/autovit-emblem.jpeg"
                alt="AutoVIT Logo"
                width={36}
                height={36}
                className="
                object-contain
                rounded-md
                dark:hidden
                "
              />
              <Image
                src="/autovit-logo-dark.jpeg"
                alt="AutoVIT Logo"
                width={36}
                height={36}
                className="
                object-contain
                rounded-md
                hidden dark:block
                "
              />
            </div>

            <span
              className="
              font-orbitron
              font-bold
              text-xl
              tracking-tighter
              uppercase
              text-gray-900 dark:text-white
              transition-colors
              "
            >
              AutoVIT
            </span>
          </div>

          {/* Copyright */}
          <p
            className="
            text-gray-600 dark:text-gray-400
            font-rajdhani
            text-center md:text-left
            transition-colors
            "
          >
            © {currentYear} AutoVIT - VIT Chennai.
            All rights reserved.
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            
            {[
              {
                name: "Home",
                href: "/#home",
              },
              {
                name: "About",
                href: "/#about",
              },
              {
                name: "Domains",
                href: "/#domains",
              },
              {
                name: "Events",
                href: "/#events",
              },
              {
                name: "Team",
                href: "/#team",
              },
              {
                name: "Contact",
                href: "/#contact",
              },
              {
                name: "Recruitment",
                href: "/recruit",
              },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="
                text-gray-600 dark:text-gray-400
                hover:text-red-600
                dark:hover:text-[#7f1d1d]
                font-rajdhani
                uppercase
                text-sm
                font-semibold
                tracking-widest
                transition-all duration-300
                hover:drop-shadow-[0_0_8px_rgba(90,18,18,0.6)]
                "
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


