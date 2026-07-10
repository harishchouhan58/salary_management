import AppNavbar from "@/components/layout/AppNavbar";
import AppSidebar from "@/components/layout/AppSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-gray-50">
      <AppSidebar />

      <main className="flex-1 min-h-screen">
        <AppNavbar />

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}