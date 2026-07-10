"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppLogo from "./AppLogo";
import { navigation } from "@/constants/navigation";

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen border-r bg-white">
      <AppLogo />

      <nav className="mt-6 px-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition
              ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}