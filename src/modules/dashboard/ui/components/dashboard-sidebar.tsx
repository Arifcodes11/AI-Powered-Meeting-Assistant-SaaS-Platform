"use client";
import Link from "next/link";
import { BotIcon, StarIcon, VideoIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import { DashboardUserButton } from "./DashboardUserButton";
import { DashboardTrial } from "./dashboard-trial";

const firstSection = [
  { icon: VideoIcon, label: "Meetings", href: "/meetings" },
  { icon: BotIcon, label: "Agents", href: "/agents" },
];
const secondSection = [{ icon: StarIcon, label: "Upgrade", href: "/upgrade" }];

export const DashboardSidebar = () => {
  const pathname = usePathname();

  const renderItems = (items: typeof firstSection) =>
    items.map((item) => {
      const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
      return (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={isActive}
            className={cn(
              "h-11 rounded-2xl px-2.5 text-emerald-50/80 transition-all duration-200 hover:bg-white/10 hover:text-white motion-safe:hover:translate-x-0.5",
              isActive &&
                "bg-white font-semibold text-emerald-950 shadow-lg shadow-black/20 hover:bg-white hover:text-emerald-950"
            )}
          >
            <Link href={item.href}>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/40"
                    : "bg-white/10 text-emerald-100"
                )}
              >
                <item.icon className="size-4.5" />
              </span>
              <span className="text-sm tracking-tight">{item.label}</span>
              {isActive && (
                <span className="ml-auto size-1.5 rounded-full bg-emerald-500" aria-hidden />
              )}
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    });

  return (
    <Sidebar className="border-r-0 bg-gradient-to-b from-[#0a3527] via-[#0d4a34] to-[#06231a]">
      <SidebarHeader className="px-4 pt-5 pb-2">
        <Link href="/" className="flex flex-col gap-1 px-1">
          <Logo size={38} tone="light" textClassName="text-2xl" />
          <span className="pl-12 text-xs font-medium tracking-wide text-emerald-100/60">
            Meetings, remembered.
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarGroup>
          <p className="px-3 pt-3 pb-2 text-[11px] font-semibold tracking-[0.14em] text-emerald-100/50 uppercase">
            Workspace
          </p>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">{renderItems(firstSection)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <p className="px-3 pt-2 pb-2 text-[11px] font-semibold tracking-[0.14em] text-emerald-100/50 uppercase">
            Plan
          </p>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">{renderItems(secondSection)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-3 px-3 pb-4 text-white">
        <DashboardTrial />
        <DashboardUserButton />
      </SidebarFooter>
    </Sidebar>
  );
};
