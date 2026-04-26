"use client";
import React, { useActionState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { ContactType } from "../_types/contact";

type DeleteButtonPropType = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
};

const DeleteButton = ({ action, contact }: DeleteButtonPropType) => {
  const [state, formAction] = useActionState(action, null);
  return (
    <form method="post" action={formAction}>
      <input type="hidden" name="id" value={contact?.id} />
      <button
        type="submit"
        className="flex items-center gap-2 border border-red-300 hover:border-red-400 hover:bg-red-100 text-red-700 px-3 py-1 rounded-md cursor-pointer"
        onClick={(e) => {
          if (!confirm("Are you sure, you want to delete this contact?")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-500 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
