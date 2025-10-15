"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from "@/components/ui/sidebar";
import { getCategories } from "@/lib/components-data";
import { SiteHeader } from "@/components/site-header";
import { Code } from "lucide-react";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const categories = getCategories();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2">
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">UI Showcase</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {categories.map((category) => (
              <SidebarMenuItem key={category.slug}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(`/components/${category.slug}`)}
                >
                  <Link href={`/components/${category.slug}`}>
                    <category.icon />
                    <span>{category.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SiteHeader />
        <main className="p-4 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
