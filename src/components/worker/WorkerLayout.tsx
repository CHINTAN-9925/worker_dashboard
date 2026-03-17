"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/worker/dashboard", icon: "🏠", label: "Home" },
  { href: "/worker/id-card", icon: "🪪", label: "My ID" },
  { href: "/worker/jobs", icon: "💼", label: "Jobs" },
  { href: "/worker/wages", icon: "💰", label: "Wages" },
  { href: "/worker/sos", icon: "🆘", label: "SOS" },
];

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen worker-bg flex flex-col max-w-md mx-auto relative">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-warm-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-saffron-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold font-display">S</span>
          </div>
          <span className="font-display font-semibold text-warm-900">SevakID</span>
        </div>
        <Link href="/worker/settings" className="text-xl">⚙️</Link>
      </header>

      {/* Page content */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 py-4">{children}</main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-warm-100 z-40">
        <div className="flex items-center justify-around py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const isSos = item.href === "/worker/sos";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all",
                  isSos
                    ? "relative -top-3 w-14 h-14 bg-red-500 text-white rounded-2xl shadow-lg flex items-center justify-center"
                    : isActive
                    ? "text-saffron-600"
                    : "text-warm-400 hover:text-warm-600"
                )}
              >
                <span className={isSos ? "text-2xl" : "text-xl"}>{item.icon}</span>
                {!isSos && (
                  <span className={cn("text-xs font-medium", isActive ? "text-saffron-600" : "text-warm-400")}>
                    {item.label}
                  </span>
                )}
                {isActive && !isSos && (
                  <div className="absolute bottom-1.5 w-1 h-1 rounded-full bg-saffron-500" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
