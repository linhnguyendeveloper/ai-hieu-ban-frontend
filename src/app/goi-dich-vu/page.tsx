"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { PricingCard } from "@/components/pricing-card";
import { useAuthStore } from "@/stores/auth-store";
import { api } from "@/lib/api-client";

export default function GoiDichVuPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen text-sm text-muted-foreground">Đang tải...</div>}>
      <GoiDichVuContent />
    </Suspense>
  );
}

function GoiDichVuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, fetchUser } = useAuthStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Handle payment callback
  useEffect(() => {
    const payment = searchParams.get("payment");
    if (payment === "success") {
      toast.success("Thanh toán thành công! Bạn đã là thành viên Premium.");
      fetchUser();
      window.history.replaceState({}, "", "/goi-dich-vu");
    } else if (payment === "error") {
      toast.error("Thanh toán thất bại. Vui lòng thử lại.");
      window.history.replaceState({}, "", "/goi-dich-vu");
    } else if (payment === "cancel") {
      toast.info("Bạn đã hủy thanh toán.");
      window.history.replaceState({}, "", "/goi-dich-vu");
    }
  }, [searchParams, fetchUser]);

  const handleUpgrade = async () => {
    if (!user) {
      router.push("/dang-nhap?redirect=/goi-dich-vu");
      return;
    }

    setIsCheckingOut(true);
    try {
      const data = await api.post("/api/v1/checkout");

      // Create hidden form and submit to SePay
      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.url;

      for (const [key, value] of Object.entries(data.fields)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      }

      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Lỗi tạo thanh toán");
      setIsCheckingOut(false);
    }
  };

  const isPremium = user?.tier === "PREMIUM";

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Chọn gói phù hợp với bạn</h1>
        <p className="text-muted-foreground">
          Nâng cấp để trải nghiệm tất cả tính năng
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <PricingCard
          name="Miễn Phí"
          price="0₫"
          features={[
            { text: "10 tin nhắn mỗi ngày", included: true },
            { text: "Trò chuyện cơ bản", included: true },
            { text: "Xem nhân vật", included: true },
            { text: "Tạo ảnh trong trò chuyện", included: false },
            { text: "Tạo nhân vật riêng", included: false },
            { text: "Không giới hạn tin nhắn", included: false },
          ]}
          isCurrentTier={!isPremium}
        />

        <PricingCard
          name="Premium"
          price="79.000₫"
          period="tháng"
          features={[
            { text: "Không giới hạn tin nhắn", included: true },
            { text: "Trò chuyện nâng cao", included: true },
            { text: "Xem nhân vật", included: true },
            { text: "Tạo ảnh trong trò chuyện", included: true },
            { text: "Tạo nhân vật riêng", included: true },
            { text: "Ưu tiên hỗ trợ", included: true },
          ]}
          isCurrentTier={isPremium}
          isRecommended
          onUpgrade={handleUpgrade}
          isLoading={isCheckingOut}
        />
      </div>
    </div>
  );
}
