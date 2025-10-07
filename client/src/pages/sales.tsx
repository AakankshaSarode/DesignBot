import { useState } from "react";
import { SalesForm } from "@/components/SalesForm";
import { BarcodeScannerModal } from "@/components/BarcodeScannerModal";
import { ReceiptPreview } from "@/components/ReceiptPreview";
import { SchoolSelector } from "@/components/SchoolSelector";
import { Book } from "@/components/InventoryTable";

//todo: remove mock functionality
const mockSchools = [
  { id: "1", name: "Greenfield High School" },
  { id: "2", name: "Riverside Academy" },
  { id: "3", name: "Oakwood Primary" },
  { id: "4", name: "Summit International" },
  { id: "5", name: "Heritage School" },
];

//todo: remove mock functionality
const mockBooks: Book[] = [
  { id: "1", title: "Mathematics Grade 10", class: "Grade 10", publisher: "Oxford", price: 450, quantity: 45, barcode: "9780199876543" },
  { id: "2", title: "English Literature", class: "Grade 9", publisher: "Pearson", price: 380, quantity: 12, barcode: "9780321876544" },
  { id: "3", title: "Science Textbook", class: "Grade 8", publisher: "Cambridge", price: 520, quantity: 23, barcode: "9781107876545" },
  { id: "5", title: "Computer Science", class: "Grade 12", publisher: "Sumita Arora", price: 615, quantity: 28, barcode: "9788177876547" },
  { id: "6", title: "Physics Fundamentals", class: "Grade 11", publisher: "HC Verma", price: 725, quantity: 18, barcode: "9788177876548" },
];

export default function SalesPage() {
  const [selectedSchool, setSelectedSchool] = useState("1");
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const handleCompleteSale = (items: any[], total: number) => {
    setReceiptData({
      items: items.map(item => ({
        title: item.title,
        class: item.class,
        quantity: item.saleQuantity,
        price: item.price,
      })),
      total,
      receiptNumber: `RCP-${Date.now()}`,
      date: new Date().toLocaleDateString(),
    });
    setShowReceipt(true);
  };

  if (showReceipt && receiptData) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">Sale Completed</h1>
          <p className="text-muted-foreground">Receipt generated successfully</p>
        </div>
        <ReceiptPreview
          schoolName={mockSchools.find(s => s.id === selectedSchool)?.name || ""}
          items={receiptData.items}
          total={receiptData.total}
          receiptNumber={receiptData.receiptNumber}
          date={receiptData.date}
          onPrint={() => {
            console.log("Print receipt");
            setShowReceipt(false);
            setReceiptData(null);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Sales Processing</h1>
        <p className="text-muted-foreground">Process book sales and generate receipts</p>
      </div>

      <SchoolSelector
        schools={mockSchools}
        selectedSchool={selectedSchool}
        onSchoolChange={setSelectedSchool}
      />

      <SalesForm
        availableBooks={mockBooks}
        onScanClick={() => setIsScannerOpen(true)}
        onCompleteSale={handleCompleteSale}
      />

      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onBarcodeScanned={(barcode) => console.log("Scanned barcode:", barcode)}
      />
    </div>
  );
}
