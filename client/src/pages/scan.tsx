import { useState } from "react";
import { BarcodeScannerModal } from "@/components/BarcodeScannerModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScanBarcode } from "lucide-react";

export default function ScanPage() {
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Quick Scan</h1>
        <p className="text-muted-foreground">Scan barcodes for quick book lookup</p>
      </div>

      <Card className="max-w-md mx-auto">
        <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
          <ScanBarcode className="h-16 w-16 text-muted-foreground" />
          <div className="text-center space-y-2">
            <h3 className="font-semibold">Ready to Scan</h3>
            <p className="text-sm text-muted-foreground">
              Click the button below to start scanning barcodes
            </p>
          </div>
          <Button size="lg" onClick={() => setIsScannerOpen(true)} data-testid="button-start-scan">
            <ScanBarcode className="mr-2 h-4 w-4" />
            Start Scanning
          </Button>
        </CardContent>
      </Card>

      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onBarcodeScanned={(barcode) => console.log("Scanned barcode:", barcode)}
      />
    </div>
  );
}
