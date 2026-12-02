/** Lea Marie Somoson - Created Created Data Table + integrated delete functionality **/

"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { SquarePen, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SerializedItem } from "@/lib/mongo/pantry";

import { type DataTableFeatures } from "./data-table-features";
import { DataTableColumnHeader } from "@/components/Table/data-table-column-header";

const columnHelper = createColumnHelper<DataTableFeatures, SerializedItem>();

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  }),
  columnHelper.accessor("quantity", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Quantity" />
    ),
  }),
  columnHelper.accessor("expiry_date", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Expiry Date" />
    ),
  }),
  columnHelper.accessor("acquisition_date", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Acquisition Date" />
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      const item = row.original;

      return (
        <div className="flex flex-row gap-2 justify-end">
          <Button variant="outline" onClick={() => {}}>
            <SquarePen /> Edit
          </Button>
          <Button
            variant="destructive"
            onClick={async () => {
              const response = await fetch("/api/item", {
                method: "DELETE",
                headers: {
                  "Content-type": "application/json",
                },
                body: JSON.stringify({ id: item.id }),
              });

              console.log("deleting item");

              const data = await response.json();
              if (!response.ok || data.success === false) {
                throw new Error(
                  data.message || data.error || "Failed to delete item",
                );
              }

              window.location.reload();
            }}
          >
            <Trash /> Delete
          </Button>
        </div>
      );
    },
  }),
]);

// -----------------------------------------------------
