"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, Upload, X, Loader2, MessageCircle } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useCreateCharacter, type Character } from "@/lib/hooks/use-api";
import { useAuthStore } from "@/stores/auth-store";

type Step = "form" | "creating" | "result";

export default function TaoNhanVatPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuthStore();
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [gender, setGender] = useState<"male" | "female">("female");
  const [personality, setPersonality] = useState("");
  const [appearance, setAppearance] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [createdCharacter, setCreatedCharacter] = useState<Character | null>(null);

  const createCharacter = useCreateCharacter();

  // Auth gate: redirect unauthenticated users to login
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/dang-nhap?redirect=/tao-nhan-vat");
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen text-sm text-muted-foreground">
        Đang tải...
      </div>
    );
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Ảnh quá lớn, tối đa 5MB");
      return;
    }
    if (!file.type.startsWith("image/")) {
      toast.error("Vui lòng chọn file ảnh");
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !personality.trim()) {
      toast.error("Vui lòng điền tên và tính cách nhân vật");
      return;
    }

    setStep("creating");

    createCharacter.mutate(
      { name: name.trim(), gender, personality: personality.trim(), appearance: appearance.trim() },
      {
        onSuccess: (character) => {
          setCreatedCharacter(character);
          setStep("result");
        },
        onError: (err) => {
          toast.error(err.message || "Có lỗi xảy ra, vui lòng thử lại");
          setStep("form");
        },
      },
    );
  };

  const handleReset = () => {
    setStep("form");
    setName("");
    setGender("female");
    setPersonality("");
    setAppearance("");
    setImagePreview(null);
    setImageFile(null);
    setCreatedCharacter(null);
  };

  // --- Creating state ---
  if (step === "creating") {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="mb-6">
          <div className="relative mx-auto w-20 h-20">
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
            </div>
          </div>
        </div>
        <h2 className="text-xl font-bold mb-2">Đang tạo nhân vật...</h2>
        <p className="text-sm text-muted-foreground mb-2">
          AI đang thiết kế <span className="font-semibold text-foreground">{name}</span> cho bạn
        </p>
        <p className="text-xs text-muted-foreground">
          Quá trình này sẽ mất vài giây
        </p>
        <Loader2 className="h-5 w-5 animate-spin mx-auto mt-6 text-muted-foreground" />
      </div>
    );
  }

  // --- Result state ---
  if (step === "result" && createdCharacter) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Nhân vật đã sẵn sàng!</h1>
          <p className="text-sm text-muted-foreground">
            {createdCharacter.name} đang chờ trò chuyện với bạn
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="relative aspect-square max-h-80 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
            {createdCharacter.avatarUrl ? (
              <Avatar className="h-48 w-48">
                <AvatarImage src={createdCharacter.avatarUrl} alt={createdCharacter.name} />
                <AvatarFallback className="text-4xl bg-primary/10 text-primary">
                  {createdCharacter.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            ) : (
              <Avatar className="h-32 w-32">
                <AvatarFallback className="text-4xl bg-primary/10 text-primary">
                  {createdCharacter.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            )}
          </div>

          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl font-bold">{createdCharacter.name}</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                {createdCharacter.gender === "female" ? "Nữ" : "Nam"}
              </span>
            </div>

            {createdCharacter.tagline && (
              <p className="text-sm text-muted-foreground italic mb-4">
                &ldquo;{createdCharacter.tagline}&rdquo;
              </p>
            )}

            <div className="space-y-3 text-sm">
              <div>
                <span className="font-medium">Tính cách:</span>{" "}
                <span className="text-muted-foreground">{createdCharacter.personality}</span>
              </div>
              {createdCharacter.appearance && (
                <div>
                  <span className="font-medium">Ngoại hình:</span>{" "}
                  <span className="text-muted-foreground">{createdCharacter.appearance}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3 mt-6">
          <Button
            className="flex-1 gap-2"
            size="lg"
            onClick={() => router.push(`/tro-chuyen/${createdCharacter.id}`)}
          >
            <MessageCircle className="h-4 w-4" />
            Trò chuyện ngay
          </Button>
          <Button variant="outline" size="lg" onClick={handleReset}>
            Tạo thêm
          </Button>
        </div>
      </div>
    );
  }

  // --- Form state ---
  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">Tạo nhân vật mới</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Thiết kế nhân vật anime theo ý bạn để trò chuyện
      </p>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thông tin nhân vật</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Name */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">
                Tên nhân vật <span className="text-destructive">*</span>
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ví dụ: Sakura, Minh Anh..."
                className="rounded-xl"
                maxLength={50}
              />
            </div>

            {/* Gender */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">
                Giới tính
              </label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={gender === "female" ? "default" : "outline"}
                  onClick={() => setGender("female")}
                  className="rounded-xl flex-1"
                >
                  Nữ
                </Button>
                <Button
                  type="button"
                  variant={gender === "male" ? "default" : "outline"}
                  onClick={() => setGender("male")}
                  className="rounded-xl flex-1"
                >
                  Nam
                </Button>
              </div>
            </div>

            {/* Personality */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">
                Tính cách <span className="text-destructive">*</span>
              </label>
              <Textarea
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                placeholder="Ví dụ: Dịu dàng, vui vẻ, biết lắng nghe, luôn động viên..."
                className="rounded-xl min-h-[80px]"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground mt-1 text-right">
                {personality.length}/500
              </p>
            </div>

            {/* Appearance */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">
                Ngoại hình
              </label>
              <Textarea
                value={appearance}
                onChange={(e) => setAppearance(e.target.value)}
                placeholder="Ví dụ: Tóc dài đen, mắt nâu, nụ cười hiền lành, mặc đồng phục..."
                className="rounded-xl min-h-[80px]"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground mt-1 text-right">
                {appearance.length}/500
              </p>
            </div>

            {/* Image upload */}
            <div>
              <label className="text-sm font-medium mb-1.5 block">
                Ảnh tham khảo <span className="text-xs text-muted-foreground font-normal">(tùy chọn)</span>
              </label>
              {imagePreview ? (
                <div className="relative rounded-xl overflow-hidden border">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    width={400}
                    height={400}
                    className="w-full h-48 object-cover"
                    unoptimized
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-background/80 hover:bg-background transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="px-3 py-2 bg-muted/50 text-xs text-muted-foreground truncate">
                    {imageFile?.name}
                  </div>
                </div>
              ) : (
                <label className="border-2 border-dashed rounded-xl p-6 text-center text-muted-foreground cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors block">
                  <Upload className="h-6 w-6 mx-auto mb-2" />
                  <p className="text-sm">Kéo thả ảnh vào đây hoặc bấm để chọn</p>
                  <p className="text-xs mt-1">PNG, JPG tối đa 5MB</p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <Button type="submit" className="w-full rounded-xl gap-2" size="lg">
              <Sparkles className="h-4 w-4" />
              Tạo nhân vật
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
