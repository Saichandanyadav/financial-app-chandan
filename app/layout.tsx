"use client";

import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ToastProvider from "@/components/ui/ToastProvider";
import ModalProvider from "@/components/ui/ModalProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-gray-50 text-gray-900">
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto bg-gray-50 p-4 sm:p-6">
              {children}
            </main>
          </div>
        </div>
        <ModalProvider />
        <ToastProvider />
      </body>
    </html>
  );
}