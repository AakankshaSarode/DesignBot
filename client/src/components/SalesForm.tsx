import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Book } from "./InventoryTable";
import { School, GraduationCap } from "lucide-react";

interface SaleItem extends Book {
  selected: boolean;
}

interface SalesFormProps {
  availableBooks: Book[];
  schools: Array<{ id: string; name: string }>;
  onCompleteSale?: (items: Book[], total: number, schoolName: string) => void;
}

export function SalesForm({ availableBooks, schools, onCompleteSale }: SalesFormProps) {
  const [selectedSchool, setSelectedSchool] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set());
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Get unique classes from available books
  const availableClasses = useMemo(() => {
    const classes = new Set(availableBooks.map(book => book.class));
    return Array.from(classes).sort();
  }, [availableBooks]);

  // Filter books based on school and class
  const filteredBooks = useMemo(() => {
    if (!selectedSchool || !selectedClass) return [];
    return availableBooks.filter(
      book => book.quantity > 0 && book.class === selectedClass
    );
  }, [availableBooks, selectedSchool, selectedClass]);

  const toggleBookSelection = (bookId: string) => {
    const newSelected = new Set(selectedBooks);
    if (newSelected.has(bookId)) {
      newSelected.delete(bookId);
    } else {
      newSelected.add(bookId);
    }
    setSelectedBooks(newSelected);
  };

  const selectAll = () => {
    setSelectedBooks(new Set(filteredBooks.map(book => book.id)));
  };

  const deselectAll = () => {
    setSelectedBooks(new Set());
  };

  const getSelectedBooksData = () => {
    return filteredBooks.filter(book => selectedBooks.has(book.id));
  };

  const total = getSelectedBooksData().reduce((sum, book) => sum + book.price, 0);

  const handleConfirmSale = () => {
    const selectedBooksData = getSelectedBooksData();
    const schoolName = schools.find(s => s.id === selectedSchool)?.name || "";
    onCompleteSale?.(selectedBooksData, total, schoolName);
  };

  if (showConfirmation) {
    const selectedBooksData = getSelectedBooksData();
    return (
      <Card>
        <CardHeader>
          <CardTitle>Confirm Sale</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <School className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">School:</span>
              <span>{schools.find(s => s.id === selectedSchool)?.name}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Class:</span>
              <span>{selectedClass}</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium">Selected Books ({selectedBooksData.length})</h4>
            {selectedBooksData.map(book => (
              <div key={book.id} className="flex justify-between items-center text-sm">
                <div>
                  <div className="font-medium">{book.title}</div>
                  <div className="text-xs text-muted-foreground">{book.publisher}</div>
                </div>
                <div className="font-medium">₹{book.price.toFixed(2)}</div>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-semibold">Total Amount:</span>
            <span className="text-2xl font-bold" data-testid="text-confirmation-total">₹{total.toFixed(2)}</span>
          </div>

          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowConfirmation(false)}
              data-testid="button-back"
            >
              Back
            </Button>
            <Button 
              className="flex-1"
              onClick={handleConfirmSale}
              data-testid="button-confirm-sale"
            >
              Confirm & Generate Receipt
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Select School</label>
          <Select value={selectedSchool} onValueChange={(value) => {
            setSelectedSchool(value);
            setSelectedClass("");
            setSelectedBooks(new Set());
          }}>
            <SelectTrigger data-testid="select-school">
              <SelectValue placeholder="Choose a school" />
            </SelectTrigger>
            <SelectContent>
              {schools.map((school) => (
                <SelectItem key={school.id} value={school.id}>
                  {school.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Select Class</label>
          <Select 
            value={selectedClass} 
            onValueChange={(value) => {
              setSelectedClass(value);
              setSelectedBooks(new Set());
            }}
            disabled={!selectedSchool}
          >
            <SelectTrigger data-testid="select-class">
              <SelectValue placeholder="Choose a class" />
            </SelectTrigger>
            <SelectContent>
              {availableClasses.map((className) => (
                <SelectItem key={className} value={className}>
                  {className}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedSchool && selectedClass && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Available Books - {selectedClass}</CardTitle>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={selectAll}
                  disabled={filteredBooks.length === 0}
                  data-testid="button-select-all"
                >
                  Select All
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={deselectAll}
                  disabled={selectedBooks.size === 0}
                  data-testid="button-deselect-all"
                >
                  Deselect All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredBooks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No books available for this class
              </div>
            ) : (
              <>
                {filteredBooks.map(book => (
                  <div 
                    key={book.id} 
                    className="flex items-center gap-4 p-3 rounded-md border hover-elevate"
                    data-testid={`book-item-${book.id}`}
                  >
                    <Checkbox
                      checked={selectedBooks.has(book.id)}
                      onCheckedChange={() => toggleBookSelection(book.id)}
                      data-testid={`checkbox-book-${book.id}`}
                    />
                    <div className="flex-1">
                      <div className="font-medium">{book.title}</div>
                      <div className="text-sm text-muted-foreground">{book.publisher}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">₹{book.price.toFixed(2)}</div>
                      <Badge variant="secondary" className="text-xs">
                        Stock: {book.quantity}
                      </Badge>
                    </div>
                  </div>
                ))}

                {selectedBooks.size > 0 && (
                  <>
                    <Separator className="my-4" />
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-sm text-muted-foreground">
                          {selectedBooks.size} book{selectedBooks.size !== 1 ? 's' : ''} selected
                        </span>
                      </div>
                      <div className="text-xl font-bold" data-testid="text-total">₹{total.toFixed(2)}</div>
                    </div>
                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={() => setShowConfirmation(true)}
                      data-testid="button-proceed-to-confirm"
                    >
                      Proceed to Confirmation
                    </Button>
                  </>
                )}
              </>
            )}
          </CardContent>
        </Card>
      )}

      {!selectedSchool && !selectedClass && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-2">
            <School className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Select a school and class to view available books</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
