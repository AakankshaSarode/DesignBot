import { SalesForm } from "../SalesForm";

const mockBooks = [
  { id: "1", title: "Mathematics Grade 10", class: "Grade 10", publisher: "Oxford", price: 450, quantity: 45, barcode: "9780199876543" },
  { id: "2", title: "English Literature", class: "Grade 9", publisher: "Pearson", price: 380, quantity: 12, barcode: "9780321876544" },
  { id: "3", title: "Science Textbook", class: "Grade 8", publisher: "Cambridge", price: 520, quantity: 23, barcode: "9781107876545" },
  { id: "5", title: "Computer Science", class: "Grade 12", publisher: "Sumita Arora", price: 615, quantity: 28, barcode: "9788177876547" },
];

export default function SalesFormExample() {
  return (
    <div className="p-6">
      <SalesForm
        availableBooks={mockBooks}
        onScanClick={() => console.log("Open barcode scanner")}
        onCompleteSale={(items, total) => console.log("Sale completed:", { items, total })}
      />
    </div>
  );
}
