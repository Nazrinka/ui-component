import { SidebarTrigger } from "@/components/ui/sidebar";
import { Code } from "lucide-react";
import Link from "next/link";
import { SearchInput } from "./search-input";
import { Suspense } from "react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center gap-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Code className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              UI Showcase
            </span>
          </Link>
        </div>
        <div className="flex-1 md:hidden">
            <SidebarTrigger />
        </div>
        <div className="hidden flex-1 md:flex">
          <Suspense fallback={null}>
            <SearchInput />
          </Suspense>
        </div>
        <div className="flex items-center justify-end space-x-2">
           {/* Theme toggle could go here */}
        </div>
      </div>
    </header>
  );
}
