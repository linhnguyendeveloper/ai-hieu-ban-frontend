import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { AuthInitializer } from "@/components/auth-initializer";
import { BottomNav } from "@/components/bottom-nav";
import { SidebarNav } from "@/components/sidebar-nav";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-be-vietnam-pro",
});

export const metadata: Metadata = {
  title: "AI Hiểu Bạn — Người bạn AI luôn hiểu và đồng hành cùng bạn",
  description:
    "Trò chuyện với nhân vật anime AI, nhận sự đồng cảm và an ủi. Tạo nhân vật riêng của bạn.",
  keywords: ["AI", "anime", "trò chuyện", "nhân vật AI", "đồng cảm", "Việt Nam"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-be-vietnam-pro)]">
        <QueryProvider>
          <AuthInitializer />
          <div className="flex min-h-screen">
            <SidebarNav className="hidden md:flex" />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
          </div>
          <BottomNav className="md:hidden" />
          <Toaster position="top-center" richColors />
        </QueryProvider>
      </body>
    </html>
  );
}
