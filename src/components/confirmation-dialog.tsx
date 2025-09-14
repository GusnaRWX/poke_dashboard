'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "./ui/dialog"

import { Button } from "./ui/button"

interface ConfirmDialogProps {
  title: string;
  description?: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  onConfirm: () => void;
  loading?: boolean;
  confirmText?: string;
  cancelText?: string;
}

export const ConfirmDialog = ({
  title,
  description,
  open,
  setOpen,
  onConfirm,
  loading = false,
  confirmText = 'Delete',
  cancelText = 'Cancel'
}: ConfirmDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <DialogFooter className="flex justify-end gap-2">
          <Button
           variant={'ghost'}
           onClick={() => setOpen(false)}
           disabled={loading}
          >
            {cancelText}
          </Button>
          <Button
           variant={'destructive'}
           onClick={onConfirm}
           disabled={loading}
          >
            {loading ? 'Deleting...' : confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}