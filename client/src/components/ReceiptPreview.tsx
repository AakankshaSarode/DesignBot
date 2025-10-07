import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Printer } from "lucide-react";

interface ReceiptItem {
  title: string;
  class: string;
  quantity: number;
  price: number;
}

interface ReceiptPreviewProps {
  schoolName: string;
  items: ReceiptItem[];
  total: number;
  receiptNumber: string;
  date: string;
  onPrint?: () => void;
}

export function ReceiptPreview({
  schoolName,
  items,
  total,
  receiptNumber,
  date,
  onPrint,
}: ReceiptPreviewProps) {
  return (
    <div className="space-y-4">
      <Card className="max-w-md mx-auto">
        <CardContent className="p-6 space-y-4" id="receipt-content">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold">BookStock Pro</h2>
            <p className="text-sm text-muted-foreground">{schoolName}</p>
            <p className="text-xs text-muted-foreground">Book Distribution Stall</p>
          </div>

          <Separator />

          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Receipt #:</span>
              <span className="font-medium" data-testid="text-receipt-number">{receiptNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date:</span>
              <span className="font-medium">{date}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-1">Item</th>
                  <th className="text-center py-1">Qty</th>
                  <th className="text-right py-1">Price</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-2">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-xs text-muted-foreground">{item.class}</div>
                    </td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-right">₹{(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Separator />

          <div className="flex justify-between items-center pt-2">
            <span className="font-semibold">Total Amount:</span>
            <span className="text-xl font-bold" data-testid="text-receipt-total">₹{total.toFixed(2)}</span>
          </div>

          <div className="text-center text-xs text-muted-foreground pt-4">
            <p>Payment Mode: Cash</p>
            <p className="mt-2">Thank you for your purchase!</p>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button onClick={onPrint} size="lg" data-testid="button-print-receipt">
          <Printer className="mr-2 h-4 w-4" />
          Print Receipt
        </Button>
      </div>
    </div>
  );
}
