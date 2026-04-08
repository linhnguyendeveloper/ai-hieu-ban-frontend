"use client";

import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Feature {
  text: string;
  included: boolean;
}

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  features: Feature[];
  isCurrentTier: boolean;
  isRecommended?: boolean;
  onUpgrade?: () => void;
  isLoading?: boolean;
}

export function PricingCard({
  name,
  price,
  period,
  features,
  isCurrentTier,
  isRecommended,
  onUpgrade,
  isLoading,
}: PricingCardProps) {
  return (
    <Card
      className={cn(
        "relative transition-shadow",
        isRecommended && "ring-2 ring-primary shadow-lg",
      )}
    >
      {isRecommended && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
          Phổ biến nhất
        </Badge>
      )}

      <CardHeader className="text-center pb-2">
        <CardTitle className="text-lg">{name}</CardTitle>
        <div className="mt-2">
          <span className="text-3xl font-bold">{price}</span>
          {period && (
            <span className="text-sm text-muted-foreground">/{period}</span>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm">
              {feature.included ? (
                <Check className="h-4 w-4 text-green-500 shrink-0" />
              ) : (
                <X className="h-4 w-4 text-muted-foreground/40 shrink-0" />
              )}
              <span
                className={cn(!feature.included && "text-muted-foreground/60")}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        <Button
          onClick={onUpgrade}
          disabled={isCurrentTier || isLoading}
          variant={isRecommended ? "default" : "outline"}
          className="w-full rounded-xl"
        >
          {isLoading
            ? "Đang xử lý..."
            : isCurrentTier
              ? "Gói hiện tại"
              : "Nâng cấp ngay"}
        </Button>
      </CardContent>
    </Card>
  );
}
