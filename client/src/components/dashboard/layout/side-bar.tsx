"use client";
import HoverNavbar from "@/components/shared/hover-navbar";
import { motion, useReducedMotion } from "motion/react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { dashboardLinks } from "@/constants/navigation-links";
import {
  Building2,
  Info,
  LayoutDashboard,
  Package,
  Phone,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const icons: Record<string, LucideIcon> = {
  Home: LayoutDashboard,
  Products: Package,
  Companies: Building2,
  Contact: Phone,
  About: Info,
};

export default function SideBar() {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <Sidebar collapsible="icon">
      <motion.div
        className="flex h-16 shrink-0 items-center justify-center border-b px-2"
        initial={reduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35 }}
      >
        <Image
          src="/logo.png"
          alt="Medical Systems Logo"
          width={183}
          height={99}
          className="h-12 w-auto object-contain group-data-[collapsible=icon]:h-8"
          loading="eager"
        />
      </motion.div>

      <SidebarMenu className="gap-1.5 p-3">
        {dashboardLinks.map((link) => {
          const Icon = icons[link.label] ?? LayoutDashboard;
          return (
            <SidebarMenuItem key={link.label}>
              <SidebarMenuButton
                asChild
                isActive={isActive(link.href)}
                tooltip={link.label}
                className="h-11 gap-3 rounded-lg px-3 text-[15px] font-medium group-data-[collapsible=icon]:size-12! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! hover:bg-accent hover:text-primary data-active:bg-primary data-active:text-white data-active:hover:bg-primary data-active:hover:text-white [&_svg]:size-5"
              >
                <HoverNavbar
                  href={link.href}
                  onClick={() => setOpenMobile(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  <Icon strokeWidth={1.75} />
                  <span className="group-data-[collapsible=icon]:sr-only">
                    {link.label}
                  </span>
                </HoverNavbar>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </Sidebar>
  );
}
