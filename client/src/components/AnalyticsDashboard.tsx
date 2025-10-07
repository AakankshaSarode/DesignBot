import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Package, DollarSign } from "lucide-react";

interface AnalyticsData {
  totalSales: number;
  totalRevenue: number;
  booksInStock: number;
  lowStockItems: number;
  schoolSales: Array<{ school: string; sales: number; revenue: number }>;
}

interface AnalyticsDashboardProps {
  data: AnalyticsData;
}

export function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
  const stats = [
    {
      title: "Total Sales",
      value: data.totalSales,
      icon: TrendingUp,
      suffix: " books",
    },
    {
      title: "Total Revenue",
      value: `₹${data.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
    },
    {
      title: "Books in Stock",
      value: data.booksInStock,
      icon: Package,
    },
    {
      title: "Low Stock Items",
      value: data.lowStockItems,
      icon: BarChart3,
      variant: "destructive" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.variant === 'destructive' ? 'text-destructive' : 'text-muted-foreground'}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(/\s/g, '-')}`}>
                {stat.value}{stat.suffix || ""}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales by School</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.schoolSales.map((school, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="font-medium">{school.school}</div>
                  <div className="text-sm text-muted-foreground">
                    {school.sales} books sold
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">₹{school.revenue.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
