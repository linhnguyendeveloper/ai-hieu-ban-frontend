"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Crown, LogOut } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useOrders } from "@/lib/hooks/use-api";

export default function HoSoPage() {
  const router = useRouter();
  const { user, isLoading, logout } = useAuthStore();
  const { data: orders } = useOrders();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/dang-nhap");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen text-sm text-muted-foreground">
        Đang tải...
      </div>
    );
  }

  const isPremium = user.tier === "PREMIUM";

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Hồ sơ</h1>

      {/* Profile card */}
      <Card className="mb-6">
        <CardContent className="flex items-center gap-4 pt-6">
          <Avatar className="h-16 w-16 ring-2 ring-primary/20">
            <AvatarImage src={user.avatar || undefined} alt={user.name || ""} />
            <AvatarFallback className="text-xl">
              {(user.name || user.email).charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg font-semibold">{user.name || "Người dùng"}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <Badge
              variant={isPremium ? "default" : "secondary"}
              className="mt-2"
            >
              {isPremium ? (
                <>
                  <Crown className="h-3 w-3 mr-1" />
                  Premium
                </>
              ) : (
                "Miễn phí"
              )}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade CTA */}
      {!isPremium && (
        <Card className="mb-6 bg-gradient-to-r from-primary/10 to-accent/10">
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="font-semibold text-sm">Nâng cấp lên Premium</p>
              <p className="text-xs text-muted-foreground">
                Không giới hạn tin nhắn, tạo ảnh, và hơn nữa
              </p>
            </div>
            <Button render={<Link href="/goi-dich-vu" />} size="sm" className="rounded-xl">
              Nâng cấp
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Usage stats */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Sử dụng hôm nay</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tin nhắn đã gửi</span>
            <span className="font-medium">
              {user.messagesUsedToday}
              {!isPremium && <span className="text-muted-foreground"> / 10</span>}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Payment history */}
      {orders && orders.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Lịch sử thanh toán</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orders.map((order: { id: string; tier: string; amount: number; status: string; createdAt: string }) => (
                <div key={order.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium">Gói {order.tier}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {order.amount.toLocaleString("vi-VN")}₫
                    </p>
                    <Badge
                      variant={order.status === "PAID" ? "default" : "secondary"}
                      className="text-[10px] h-4"
                    >
                      {order.status === "PAID"
                        ? "Đã thanh toán"
                        : order.status === "PENDING"
                          ? "Chờ thanh toán"
                          : "Thất bại"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Separator className="my-6" />

      {/* Logout */}
      <Button
        variant="outline"
        onClick={logout}
        className="w-full rounded-xl text-destructive border-destructive/30 hover:bg-destructive/10"
      >
        <LogOut className="h-4 w-4 mr-2" />
        Đăng xuất
      </Button>
    </div>
  );
}
