import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Keyboard } from "lucide-react";

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBarcodeScanned: (barcode: string) => void;
}

export function BarcodeScannerModal({
  isOpen,
  onClose,
  onBarcodeScanned,
}: BarcodeScannerModalProps) {
  const [manualBarcode, setManualBarcode] = useState("");
  const [scanMode, setScanMode] = useState<"camera" | "manual">("camera");

  const handleManualSubmit = () => {
    if (manualBarcode.trim()) {
      onBarcodeScanned(manualBarcode.trim());
      setManualBarcode("");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Scan Barcode</DialogTitle>
          <DialogDescription>
            Use your device camera or enter barcode manually
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          <Button
            variant={scanMode === "camera" ? "default" : "outline"}
            onClick={() => setScanMode("camera")}
            className="flex-1"
            data-testid="button-camera-mode"
          >
            <Camera className="mr-2 h-4 w-4" />
            Camera
          </Button>
          <Button
            variant={scanMode === "manual" ? "default" : "outline"}
            onClick={() => setScanMode("manual")}
            className="flex-1"
            data-testid="button-manual-mode"
          >
            <Keyboard className="mr-2 h-4 w-4" />
            Manual
          </Button>
        </div>

        {scanMode === "camera" ? (
          <div className="space-y-4">
            <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
              <div className="text-center space-y-2">
                <Camera className="h-12 w-12 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Camera access required
                </p>
                <p className="text-xs text-muted-foreground">
                  Position barcode within the frame
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="barcode">Barcode Number</Label>
              <Input
                id="barcode"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                placeholder="Enter barcode..."
                onKeyDown={(e) => e.key === "Enter" && handleManualSubmit()}
                data-testid="input-manual-barcode"
              />
            </div>
            <Button
              onClick={handleManualSubmit}
              className="w-full"
              data-testid="button-submit-barcode"
            >
              Add Book
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
