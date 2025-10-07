import { useState } from "react";
import { SalesForm } from "@/components/SalesForm";
import { ReceiptPreview } from "@/components/ReceiptPreview";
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
  { id: "4", title: "Social Studies", class: "Grade 8", publisher: "NCERT", price: 290, quantity: 18, barcode: "9788174876546" },
  { id: "5", title: "Computer Science", class: "Grade 12", publisher: "Sumita Arora", price: 615, quantity: 28, barcode: "9788177876547" },
  { id: "6", title: "Physics Fundamentals", class: "Grade 11", publisher: "HC Verma", price: 725, quantity: 18, barcode: "9788177876548" },
  { id: "7", title: "Chemistry Practical", class: "Grade 10", publisher: "Lakhmir Singh", price: 395, quantity: 22, barcode: "9788177876549" },
  { id: "8", title: "Biology Lab Manual", class: "Grade 9", publisher: "Cambridge", price: 340, quantity: 15, barcode: "9788177876550" },
  { id: "9", title: "Hindi Textbook", class: "Grade 9", publisher: "NCERT", price: 180, quantity: 25, barcode: "9788177876551" },
  { id: "10", title: "Geography Atlas", class: "Grade 10", publisher: "Oxford", price: 275, quantity: 30, barcode: "9788177876552" },
];

export default function SalesPage() {
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const handleCompleteSale = (items: Book[], total: number, schoolName: string) => {
    setReceiptData({
      items: items.map(item => ({
        title: item.title,
        class: item.class,
        quantity: 1,
        price: item.price,
      })),
      total,
      schoolName,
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
          schoolName={receiptData.schoolName}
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
        <p className="text-muted-foreground">Select school and class to choose books for purchase</p>
      </div>

      <SalesForm
        availableBooks={mockBooks}
        schools={mockSchools}
        onCompleteSale={handleCompleteSale}
      />
    </div>
  );
}
