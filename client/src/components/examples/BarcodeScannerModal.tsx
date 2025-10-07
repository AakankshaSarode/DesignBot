import { useState } from "react";
import { BarcodeScannerModal } from "../BarcodeScannerModal";
import { Button } from "@/components/ui/button";

export default function BarcodeScannerModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>Open Scanner</Button>
      <BarcodeScannerModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onBarcodeScanned={(barcode) => console.log("Scanned:", barcode)}
      />
    </div>
  );
}
