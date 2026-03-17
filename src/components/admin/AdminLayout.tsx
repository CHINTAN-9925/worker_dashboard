"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin/dashboard", icon: "📊", label: "Dashboard" },
  { href: "/admin/verifications", icon: "📋", label: "Verifications" },
  { href: "/admin/workers", icon: "👥", label: "All Workers" },
  { href: "/admin/sos", icon: "🆘", label: "SOS Alerts" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen admin-bg flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-warm-900 sticky top-0 h-screen text-white">
        <div className="px-6 py-5 border-b border-warm-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-saffron-500 flex items-center justify-center">
              <span className="text-white text-sm font-bold">S</span>
            </div>
            <div>
              <div className="font-display font-bold text-sm">SevakID</div>
              <div className="text-xs text-warm-400">Admin Dashboard</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-saffron-500 text-white"
                    : "text-warm-300 hover:bg-warm-800 hover:text-white"
                )}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-warm-700">
          <div className="px-3 py-2 mb-2">
            <div className="text-xs text-warm-400">Logged in as</div>
            <div className="text-sm text-white font-medium">Admin</div>
            <div className="text-xs text-warm-400">admin@sevakid.in</div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-warm-400 hover:bg-warm-800 hover:text-white w-full transition-all"
          >
            <span className="text-lg">🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-warm-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-saffron-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">S</span>
          </div>
          <span className="font-display font-bold text-white text-sm">Admin Dashboard</span>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 min-w-0 p-6 md:p-8 mt-14 md:mt-0 overflow-auto">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-warm-900 border-t border-warm-700">
        <div className="flex items-center justify-around py-2 px-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-xs font-medium",
                  isActive ? "text-saffron-400" : "text-warm-400"
                )}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
