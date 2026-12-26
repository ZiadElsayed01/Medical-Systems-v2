"use client";
import { Cup } from "@/components/shared/cup";
import HoverNavbar from "@/components/shared/hover-navbar";
import { Rail } from "@/components/shared/rail";
import { Button } from "@/components/ui/button";
import { NavbarSearch } from "@/components/website/layout/navbar-search";
import { links } from "@/constants/navigation-links";
import { cn } from "@/lib/utils";
import { Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const toggleMenu = () => {
    setIsMobileSearchOpen(false);
    setIsMenuOpen((prev) => !prev);
  };

  const toggleMobileSearch = () => {
    setIsMenuOpen(false);
    setIsMobileSearchOpen((prev) => !prev);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b bg-white"
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Rail>
        <nav className="grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          {/* Search - left */}
          <div className="hidden lg:block">
            <NavbarSearch />
          </div>

          {/* Logo - centered */}
          <Link href="/" className="justify-self-start lg:justify-self-center">
            <Image
              src="/logo.png"
              alt="Medical Systems Logo"
              width={183}
              height={99}
              loading="eager"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop navigation - right */}
          <div className="hidden items-center justify-end gap-8 lg:flex">
            {links.map((link) => (
              <HoverNavbar
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "group relative flex h-11 items-center text-[17px] font-medium transition-colors hover:text-primary",
                  isActive(link.href) && "text-primary",
                )}
              >
                {link.label}
                <Cup
                  className={cn(
                    "absolute -bottom-0.5 left-1/2 h-2 w-7 -translate-x-1/2 opacity-0 transition-opacity group-hover:opacity-100",
                    isActive(link.href) && "opacity-100",
                  )}
                />
              </HoverNavbar>
            ))}
          </div>

          {/* Mobile search and menu buttons */}
          <div className="flex items-center gap-2 justify-self-end lg:hidden">
            <Button
              onClick={toggleMobileSearch}
              variant="ghost"
              size="icon-lg"
              aria-label="Search products"
              aria-expanded={isMobileSearchOpen}
            >
              {isMobileSearchOpen ? (
                <X className="size-5" />
              ) : (
                <Search className="size-5" />
              )}
            </Button>
            <Button
              onClick={toggleMenu}
              variant="ghost"
              size="icon-lg"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </Button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {isMobileSearchOpen && (
            <motion.div
              className="border-t py-3 lg:hidden"
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              <NavbarSearch
                className="w-full"
                autoFocus
                onSelect={() => setIsMobileSearchOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              className="overflow-hidden border-t lg:hidden"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
            >
              <div className="flex flex-col gap-1 py-4">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: reduceMotion ? 0 : 0.04 * i,
                      duration: 0.2,
                    }}
                  >
                    <HoverNavbar
                      href={link.href}
                      className={cn(
                        "block rounded-lg px-3 py-3 text-lg font-medium hover:bg-accent hover:text-primary",
                        isActive(link.href) && "bg-accent text-primary",
                      )}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </HoverNavbar>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Rail>
    </motion.header>
  );
}
