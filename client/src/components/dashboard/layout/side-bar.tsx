"use client";
import HoverNavbar from "@/components/shared/hover-navbar";
import { motion, useReducedMotion } from "motion/react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { dashboardLinks } from "@/constants/navigation-links";
import { Building2, Home, Info, Package, Send } from "lucide-react";
import Image from "next/image";

export default function SideBar() {
  const reduceMotion = useReducedMotion();
  const getIcon = (label: string) => {
    switch (label) {
      case "Home":
        return <Home className="w-5 h-5" />;
      case "Products":
        return <Package className="w-5 h-5" />;
      case "Companies":
        return <Building2 className="w-5 h-5" />;
      case "About":
        return <Info className="w-5 h-5" />;
      case "Contact":
        return <Send className="w-5 h-5" />;
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  return (
    <Sidebar className="border-r border-primary bg-linear-to-b from-slate-50 to-white shadow-lg">
      <motion.div
        className="border-b border-primary"
        initial={reduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35 }}
      >
        <Image
          src="/logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="mx-auto my-4 object-contain w-auto h-auto"
          loading="eager"
        />
      </motion.div>

      <SidebarMenu className="py-6 px-2 space-y-2">
        {dashboardLinks.map((link, i) => (
          <motion.div
            key={link.label}
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
              delay: reduceMotion ? 0 : 0.05 * i,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <HoverNavbar
                  href={link.href}
                  className="group relative p-6 text-slate-700 hover:text-primary hover:bg-primary font-medium transition-all duration-300 rounded-md hover:shadow-md flex items-center space-x-4 border border-transparent hover:border-primary"
                >
                  <div className="text-slate-500 group-hover:text-primary transition-colors duration-300">
                    {getIcon(link.label)}
                  </div>
                  <span className="font-semibold text-lg">{link.label}</span>
                </HoverNavbar>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </motion.div>
        ))}
      </SidebarMenu>
    </Sidebar>
  );
}
