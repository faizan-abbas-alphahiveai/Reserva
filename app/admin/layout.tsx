"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/admin-layout/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Paths where sidebar should be hidden
  const hiddenSidebarRoutes = [
    "/admin/onboarding",
    "/admin/auth/login",
    "/admin/auth/signup",
    "/admin/platform-connection",
    "/admin/auth/forget-password",
    "/admin/auth/reset-password",
    "/admin/auth/otp",
  ];

  const isHidden = hiddenSidebarRoutes.some((route) =>
    pathname.startsWith(route)
  );

  return (
    <div className="flex">
      {/* Sidebar */}
      {!isHidden && (
        <aside className="fixed top-0 left-0 h-screen z-50">
          <Sidebar />
        </aside>
      )}

      {/* Main Content */}
      <main
        className={`flex-1 min-h-screen transition-all duration-300 ${
          !isHidden ? "ml-20 md:ml-[19rem]" : "ml-0"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
