"use client";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Trash2 } from "lucide-react";

import { deleteEmployee } from "@/services/employee.service";


interface Props {
  id: string;
  onDelete: () => void;
}

export default  function DeleteEmployeeDialog({ id, onDelete }: Props) {
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
   
    try {
      
      await deleteEmployee(id);

      setOpen(false);

      await onDelete();

    } catch (error) {
      console.error(error);
      alert("Failed to delete employee");
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger >
        <button className="rounded-md p-2 text-red-600 hover:bg-red-100">
          <Trash2 size={18} />
        </button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete Employee?
          </AlertDialogTitle>
        </AlertDialogHeader>

        <p>This action cannot be undone.</p>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction onClick={handleDelete}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}