"use client";
import HoverNavbar from "@/components/shared/hover-navbar";
import { Button } from "@/components/ui/button";
import { links } from "@/constants/navigation-links";
import { Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearchClick = () => {
    router.push("/products?focus=true");
  };

  return (
    <motion.header
      className="bg-white sticky top-0 z-50 border-b border-gray-200"
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="w-full mx-auto px-4 lg:px-8">
        {/* Main Navigation */}
        <div className="py-4">
          <nav className="flex items-center justify-between">
            {/* Search Bar - Left (Hidden on mobile, visible on md+) */}
            <div className="hidden lg:block w-1/3">
              <Button
                onClick={handleSearchClick}
                variant="outline"
                className="w-[70%] justify-start text-gray-500 hover:text-primary hover:border-primary transition-colors"
              >
                <Search className="w-4 h-4 mr-2" />
                Search products...
              </Button>
            </div>

            {/* Logo - Centered */}
            <div className="flex items-center lg:justify-center md:w-1/3">
              <Link href={"/"}>
                <Image
                  src="/logo.png"
                  alt="Medical Systems Logo"
                  width={70}
                  height={70}
                  loading="eager"
                  className="object-contain w-auto h-auto"
                />
              </Link>
            </div>

            {/* Desktop Navigation - Right */}
            <div className="hidden md:flex items-center justify-end space-x-1 gap-2 md:w-1/3">
              {links.map((link) => (
                <div key={link.href} className="relative group ">
                  <HoverNavbar
                    href={link.href}
                    className="relative px-4 py-2 text-gray-700 hover:text-primary font-medium transition-all duration-200 rounded-md hover:bg-blue-50/50 flex items-center space-x-1"
                  >
                    <span>{link.label}</span>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-8"></div>
                  </HoverNavbar>
                </div>
              ))}
            </div>

            {/* CTA Button & Mobile Menu */}
            <div className="items-center space-x-4 flex md:hidden lg:hidden">
              {/* Mobile Search Button */}
              <Button
                onClick={handleSearchClick}
                variant="ghost"
                size="icon-lg"
                className="cursor-pointer hover:bg-gray-100 transition-colors duration-200"
                aria-label="Search products"
              >
                <Search className="text-gray-700 w-6 h-6" />
              </Button>

              {/* Mobile Menu Button */}
              <Button
                onClick={toggleMenu}
                variant="ghost"
                size="icon-lg"
                className="cursor-pointer hover:bg-gray-100 transition-colors duration-200"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="text-gray-700 w-6 h-6" />
                ) : (
                  <Menu className="text-gray-700 w-6 h-6" />
                )}
              </Button>
            </div>
          </nav>

          <AnimatePresence initial={false}>
            {isMenuOpen && (
              <motion.div
                className="lg:hidden mt-4 overflow-hidden border-t border-gray-200"
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
              >
                <div className="flex flex-col space-y-1 py-4 gap-4">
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
                        className="text-gray-700 hover:text-primary hover:bg-blue-50/50 p-3 px-4 rounded-md transition-all duration-200 font-medium"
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
        </div>
      </div>
    </motion.header>
  );
}
