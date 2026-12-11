import "./globals.css";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { ToastProvider } from "@/components/ui/Toast";

export default function AdminLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        <ToastProvider>
          <AdminLayout>{children}</AdminLayout>
        </ToastProvider>
      </body>
    </html>
  );
}
