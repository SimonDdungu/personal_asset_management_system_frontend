"use client"

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BlueButton, WhiteButton } from "@/src/components/ui";
import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import { ChevronLeft, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";

interface RecordDetailViewProps {
  title: string;
  recordName: string;
  basePath: string;
  editPath?: string;
  isLoading: boolean;
  isFetching: boolean;
  hasError: boolean;
  isDeleting: boolean;
  onDelete: () => Promise<void>;
  headerActions?: ReactNode;
  children: ReactNode;
}

const RecordDetailView = ({
  title,
  recordName,
  basePath,
  editPath,
  isLoading,
  isFetching,
  hasError,
  isDeleting,
  onDelete,
  headerActions,
  children,
}: RecordDetailViewProps) => {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleteError("");
    try {
      await onDelete();
      router.push(basePath);
    } catch {
      setDeleteError("Could not delete this record. Please try again.");
    }
  };

  return (
    <section className="px-10 py-10">
      <div className="mb-5 flex items-center justify-between">
        <Link href={basePath} className="flex items-center text-xl hover:underline">
          <ChevronLeft size={25} />
          {title}
        </Link>
        <div className="flex items-center gap-x-3">
          {headerActions}
          {editPath && (
            <BlueButton disabled={isLoading || isFetching || hasError} link={editPath} label="Edit" icon={Pencil} />
          )}
          <WhiteButton
            disabled={isLoading || isFetching || hasError || isDeleting}
            label="Delete"
            textColor="text-red-600"
            onClick={() => setDialogOpen(true)}
            icon={Trash2}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="relative h-72">
          <FullScreenLoadingSpinner />
        </div>
      ) : (
        <div className="rounded-lg border bg-white p-8">
          <h1 className="mb-5 border-b pb-4 text-2xl font-medium">{recordName || title}</h1>
          {children}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {title}</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {recordName || "this record"}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {deleteError && <p role="alert" className="text-sm text-red-600">{deleteError}</p>}
          <DialogFooter>
            <Button variant="outline" disabled={isDeleting} onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-red-600 text-white hover:bg-red-700"
              disabled={isDeleting}
              onClick={handleDelete}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default RecordDetailView;
