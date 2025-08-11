
import { AdminHeader } from '@/components/admin/Header';
import { AdminSidebar } from '@/components/admin/Sidebar';
import { SidebarProvider } from '@/hooks/use-sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-gray-100/30 flex dark:bg-background">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <AdminHeader />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
              {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
