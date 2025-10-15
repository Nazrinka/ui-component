"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export function SearchInput() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }

    const pathParts = pathname.split('/').filter(Boolean);
    let targetPath = pathname;
    
    // If on a component detail page (e.g., /components/buttons/primary-button),
    // redirect to the parent category page to perform the search.
    if (pathParts.length === 3 && pathParts[0] === 'components') {
      targetPath = `/${pathParts[0]}/${pathParts[1]}`;
    }

    replace(`${targetPath}?${params.toString()}`);
  }, 300);

  return (
    <div className="relative w-full md:w-full max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search components..."
        className="pl-10"
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("q")?.toString()}
      />
    </div>
  );
}
