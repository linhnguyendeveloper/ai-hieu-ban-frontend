"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CharacterCard } from "@/components/character-card";
import { useFeaturedCharacters, useCharacters } from "@/lib/hooks/use-api";
import { useAuthStore } from "@/stores/auth-store";
import { Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type GenderFilter = "all" | "female" | "male";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen text-sm text-muted-foreground">Đang tải...</div>}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();
  const { user } = useAuthStore();
  const { data: featured, isLoading: featuredLoading } = useFeaturedCharacters();
  const { data: all, isLoading: allLoading } = useCharacters();
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");

  useEffect(() => {
    const login = searchParams.get("login");
    if (login === "success") {
      toast.success("Đăng nhập thành công! Chào mừng bạn.");
      window.history.replaceState({}, "", "/");
    }
  }, [searchParams]);

  const filteredCharacters = useMemo(() => {
    if (!all) return [];
    if (genderFilter === "all") return all;
    return all.filter((c) => c.gender === genderFilter);
  }, [all, genderFilter]);

  const filterTabs: { key: GenderFilter; label: string }[] = [
    { key: "all", label: "Tất cả" },
    { key: "female", label: "Nữ" },
    { key: "male", label: "Nam" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
            AI Hiểu Bạn
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
            Người bạn AI luôn hiểu và đồng hành cùng bạn. Trò chuyện, chia sẻ,
            và nhận sự đồng cảm mọi lúc mọi nơi.
          </p>
          <div className="flex gap-3 justify-center">
            {user ? (
              <Button render={<Link href="#nhan-vat" />} size="lg" className="rounded-xl text-base">
                Bắt đầu trò chuyện
              </Button>
            ) : (
              <Button render={<Link href="/dang-nhap" />} size="lg" className="rounded-xl text-base">
                Bắt đầu ngay
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Featured Characters */}
      <section id="nhan-vat" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          <h2 className="text-2xl font-bold">Nhân vật nổi bật</h2>
        </div>
        {featuredLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured?.map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        )}
      </section>

      {/* All Characters with Filter */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Tất cả nhân vật</h2>
          </div>

          {/* Gender filter tabs */}
          <div className="flex gap-1 bg-muted rounded-xl p-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setGenderFilter(tab.key)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                  genderFilter === tab.key
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {allLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : filteredCharacters.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">Không tìm thấy nhân vật nào</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredCharacters.map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
