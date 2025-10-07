import { AnalyticsDashboard } from "@/components/AnalyticsDashboard";

//todo: remove mock functionality
const mockData = {
  totalSales: 1247,
  totalRevenue: 542380,
  booksInStock: 3842,
  lowStockItems: 12,
  schoolSales: [
    { school: "Greenfield High School", sales: 342, revenue: 154320 },
    { school: "Riverside Academy", sales: 298, revenue: 132450 },
    { school: "Oakwood Primary", sales: 256, revenue: 98760 },
    { school: "Summit International", sales: 221, revenue: 89540 },
    { school: "Heritage School", sales: 130, revenue: 67310 },
  ],
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Analytics & Reports</h1>
        <p className="text-muted-foreground">Track sales performance and inventory metrics</p>
      </div>

      <AnalyticsDashboard data={mockData} />
    </div>
  );
}
