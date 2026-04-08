"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, PlusCircle, Crown, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/tro-chuyen/1", label: "Trò chuyện", icon: MessageCircle },
  { href: "/tao-nhan-vat", label: "Tạo nhân vật", icon: PlusCircle },
  { href: "/goi-dich-vu", label: "Gói dịch vụ", icon: Crown },
  { href: "/ho-so", label: "Hồ sơ", icon: User },
];

export function SidebarNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <aside
      className={cn(
        "w-60 border-r bg-card flex-col justify-between p-4",
        className,
      )}
    >
      <div>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8 px-2">
          <span className="text-2xl">💬</span>
          <h1 className="text-lg font-bold tracking-tight">AI Hiểu Bạn</h1>
        </Link>

        {/* Nav items */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("/").slice(0, 2).join("/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User section */}
      {user && (
        <div>
          <Separator className="mb-4" />
          <div className="flex items-center gap-3 px-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src={user.avatar || undefined} alt={user.name || ""} />
              <AvatarFallback>
                {(user.name || user.email).charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {user.name || user.email}
              </p>
              <Badge
                variant={user.tier === "PREMIUM" ? "default" : "secondary"}
                className="text-[10px] h-4"
              >
                {user.tier === "PREMIUM" ? "Premium" : "Miễn phí"}
              </Badge>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground"
              title="Đăng xuất"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
