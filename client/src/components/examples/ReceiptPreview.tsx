import { ReceiptPreview } from "../ReceiptPreview";

const mockItems = [
  { title: "Mathematics Grade 10", class: "Grade 10", quantity: 1, price: 450 },
  { title: "English Literature", class: "Grade 9", quantity: 1, price: 380 },
  { title: "Science Textbook", class: "Grade 8", quantity: 1, price: 520 },
];

export default function ReceiptPreviewExample() {
  return (
    <div className="p-6">
      <ReceiptPreview
        schoolName="Greenfield High School"
        items={mockItems}
        total={1350}
        receiptNumber={`RCP${Date.now()}`}
        date={new Date().toLocaleDateString()}
        onPrint={() => console.log("Receipt printed")}
      />
    </div>
  );
}
