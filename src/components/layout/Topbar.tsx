"use client";
import React from "react";
import { Button } from "../ui/Button";
import { Filter, Search } from "lucide-react";
import { usePathname } from "next/navigation";

export const Topbar: React.FC<{ title?: string; subtitle?: string }> = ({
  title = "Service Board",
  subtitle = "Overview of current maintenance tasks.",
}) => {
  const pathname = usePathname();
  return (
    <header className="flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-extrabold text-sky-800">{title}</h1>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>
      {pathname !== "/history" && (
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Cari plat nomor, pelanggan..."
              className="pl-10 pr-3 py-2 w-72 max-w-xs rounded-md border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
          <Button variant="ghost" className="px-3 py-2 flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-600" />
            Filter
          </Button>
        </div>
      )}
    </header>
  );
};

export default Topbar;
