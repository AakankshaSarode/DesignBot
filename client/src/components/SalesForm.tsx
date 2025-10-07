import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScanBarcode, Plus, Trash2, Minus } from "lucide-react";
import { Book } from "./InventoryTable";

interface SaleItem extends Book {
  saleQuantity: number;
}

interface SalesFormProps {
  availableBooks: Book[];
  onScanClick?: () => void;
  onCompleteSale?: (items: SaleItem[], total: number) => void;
}

export function SalesForm({ availableBooks, onScanClick, onCompleteSale }: SalesFormProps) {
  const [saleItems, setSaleItems] = useState<SaleItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const addItem = (book: Book) => {
    const existingItem = saleItems.find(item => item.id === book.id);
    if (existingItem) {
      updateQuantity(book.id, existingItem.saleQuantity + 1);
    } else {
      setSaleItems([...saleItems, { ...book, saleQuantity: 1 }]);
    }
    setSearchTerm("");
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
    } else {
      setSaleItems(saleItems.map(item => 
        item.id === id ? { ...item, saleQuantity: Math.min(quantity, item.quantity) } : item
      ));
    }
  };

  const removeItem = (id: string) => {
    setSaleItems(saleItems.filter(item => item.id !== id));
  };

  const total = saleItems.reduce((sum, item) => sum + (item.price * item.saleQuantity), 0);

  const filteredBooks = availableBooks.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
    book.quantity > 0
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Add Books</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="search"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-book-search"
            />
            <Button onClick={onScanClick} variant="outline" size="icon" data-testid="button-scan">
              <ScanBarcode className="h-4 w-4" />
            </Button>
          </div>

          {searchTerm && filteredBooks.length > 0 && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {filteredBooks.slice(0, 5).map(book => (
                <Button
                  key={book.id}
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => addItem(book)}
                  data-testid={`button-add-${book.id}`}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  <div className="flex-1 text-left">
                    <div className="font-medium">{book.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {book.class} • ₹{book.price}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cart</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {saleItems.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No items added yet
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {saleItems.map(item => (
                  <div key={item.id} className="flex items-center gap-3" data-testid={`cart-item-${item.id}`}>
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.title}</div>
                      <div className="text-xs text-muted-foreground">₹{item.price} each</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.saleQuantity - 1)}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{item.saleQuantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, item.saleQuantity + 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => removeItem(item.id)}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="w-20 text-right font-medium">
                      ₹{(item.price * item.saleQuantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-bold" data-testid="text-total">₹{total.toFixed(2)}</span>
              </div>

              <Button 
                className="w-full" 
                size="lg"
                onClick={() => onCompleteSale?.(saleItems, total)}
                data-testid="button-complete-sale"
              >
                Complete Sale & Print Receipt
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
