import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="text-6xl mb-4">😢</span>
      <h1 className="text-2xl font-bold mb-2">Không tìm thấy trang</h1>
      <p className="text-muted-foreground mb-6">
        Trang bạn tìm kiếm không tồn tại hoặc đã bị xóa.
      </p>
      <Button render={<Link href="/" />} className="rounded-xl">
        Về trang chủ
      </Button>
    </div>
  );
}
