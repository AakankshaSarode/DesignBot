import { Badge } from "@/components/ui/badge";

interface StockBadgeProps {
  quantity: number;
  threshold?: { low: number; medium: number };
}

export function StockBadge({ quantity, threshold = { low: 5, medium: 20 } }: StockBadgeProps) {
  const getVariant = () => {
    if (quantity === 0) return "destructive";
    if (quantity <= threshold.low) return "destructive";
    if (quantity <= threshold.medium) return "secondary";
    return "default";
  };

  const getLabel = () => {
    if (quantity === 0) return "Out of Stock";
    if (quantity <= threshold.low) return "Low Stock";
    if (quantity <= threshold.medium) return "Limited";
    return "In Stock";
  };

  return (
    <Badge variant={getVariant()} data-testid={`badge-stock-${quantity}`}>
      {getLabel()} ({quantity})
    </Badge>
  );
}
