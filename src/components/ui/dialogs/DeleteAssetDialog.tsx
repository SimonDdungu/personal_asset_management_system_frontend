import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

interface DeleteAssetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
  error?: string;
  assetName?: string;
}

export function DeleteAssetDialog({
  open,
  onOpenChange,
  onConfirm,
  isDeleting,
  error,
  assetName
}: DeleteAssetDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Asset</DialogTitle>
          <DialogDescription className="pt-2 pb-3 text-gray-800">
            Are you sure you want to delete {assetName ?? "this asset"}?
          </DialogDescription>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={isDeleting}
            onClick={() => onOpenChange(false)}
            className={`cursor-pointer ${isDeleting ? "opacity-50" : "opacity-100"}`}
          >
            Cancel
          </Button>

          <Button
            className={`bg-red-600 text-white hover:bg-red-700 cursor-pointer ${isDeleting ? "opacity-50" : "opacity-100"}`}
            disabled={isDeleting}
            onClick={onConfirm}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}