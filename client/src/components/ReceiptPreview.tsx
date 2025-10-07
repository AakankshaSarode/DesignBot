import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Printer, Download } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import Barcode from "react-barcode";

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
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: receiptRef,
    documentTitle: `Receipt-${receiptNumber}`,
    onAfterPrint: () => {
      onPrint?.();
    },
  });

  const handleDownload = () => {
    // Create a printable version
    if (receiptRef.current) {
      const printWindow = window.open('', '', 'width=800,height=600');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Receipt ${receiptNumber}</title>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .receipt { max-width: 400px; margin: 0 auto; }
                table { width: 100%; border-collapse: collapse; }
                th, td { padding: 8px; text-align: left; border-bottom: 1px solid #ddd; }
                .total { font-size: 1.5em; font-weight: bold; }
                .center { text-align: center; }
              </style>
            </head>
            <body>
              ${receiptRef.current.innerHTML}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="space-y-4">
      <Card className="max-w-md mx-auto">
        <CardContent className="p-6 space-y-4" ref={receiptRef}>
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

          <Separator />

          <div className="flex justify-center py-2">
            <Barcode 
              value={receiptNumber} 
              width={1.5}
              height={50}
              fontSize={12}
              displayValue={true}
            />
          </div>

          <div className="text-center text-xs text-muted-foreground pt-2">
            <p>Payment Mode: Cash</p>
            <p className="mt-2">Thank you for your purchase!</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-center">
        <Button onClick={handlePrint} size="lg" data-testid="button-print-receipt">
          <Printer className="mr-2 h-4 w-4" />
          Print Receipt
        </Button>
        <Button onClick={handleDownload} size="lg" variant="outline" data-testid="button-download-receipt">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
      </div>
    </div>
  );
}
