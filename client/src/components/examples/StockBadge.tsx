import { StockBadge } from "../StockBadge";

export default function StockBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3 p-4">
      <StockBadge quantity={150} />
      <StockBadge quantity={15} />
      <StockBadge quantity={3} />
      <StockBadge quantity={0} />
    </div>
  );
}
