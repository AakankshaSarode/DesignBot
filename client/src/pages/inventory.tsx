import { useState } from "react";
import { InventoryTable, Book } from "@/components/InventoryTable";
import { SchoolSelector } from "@/components/SchoolSelector";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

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
  { id: "3", title: "Science Textbook", class: "Grade 8", publisher: "Cambridge", price: 520, quantity: 3, barcode: "9781107876545" },
  { id: "4", title: "History of India", class: "Grade 11", publisher: "NCERT", price: 290, quantity: 0, barcode: "9788174876546" },
  { id: "5", title: "Computer Science", class: "Grade 12", publisher: "Sumita Arora", price: 615, quantity: 28, barcode: "9788177876547" },
  { id: "6", title: "Physics Fundamentals", class: "Grade 11", publisher: "HC Verma", price: 725, quantity: 18, barcode: "9788177876548" },
  { id: "7", title: "Chemistry Practical", class: "Grade 10", publisher: "Lakhmir Singh", price: 395, quantity: 22, barcode: "9788177876549" },
  { id: "8", title: "Biology Lab Manual", class: "Grade 9", publisher: "Cambridge", price: 340, quantity: 5, barcode: "9788177876550" },
];

export default function InventoryPage() {
  const [selectedSchool, setSelectedSchool] = useState("1");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage book inventory across schools</p>
        </div>
        <Button data-testid="button-add-book">
          <Plus className="mr-2 h-4 w-4" />
          Add Book
        </Button>
      </div>

      <SchoolSelector
        schools={mockSchools}
        selectedSchool={selectedSchool}
        onSchoolChange={setSelectedSchool}
      />

      <InventoryTable books={mockBooks} onEdit={(book) => console.log("Edit:", book)} />
    </div>
  );
}
