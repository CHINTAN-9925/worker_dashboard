"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/government/dashboard", icon: "📊", label: "Dashboard" },
];

export default function GovtLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen govt-bg flex flex-col">
      {/* Top nav */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-warm-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                <span className="text-white text-lg">🏛️</span>
              </div>
              <div>
                <div className="font-display font-bold text-warm-900">SevakID</div>
                <div className="text-xs text-warm-400">Government Analytics Portal</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-1 ml-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname.startsWith(item.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-warm-600 hover:bg-warm-50"
                  )}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right">
              <div className="text-xs text-warm-500">Ministry of Labour</div>
              <div className="text-sm font-medium text-warm-800">Read-only Access</div>
            </div>
            <button
              onClick={() => { logout(); router.push("/government/login"); }}
              className="text-sm text-warm-500 hover:text-warm-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6 md:py-8">
        {children}
      </main>
    </div>
  );
}
