/** Lea Marie Somoson - Created Created Data Table **/

"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { SquarePen, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SerializedItem } from "@/lib/mongo/pantry";

import { type DataTableFeatures } from "./data-table-features";
import { DataTableColumnHeader } from "@/components/Table/data-table-column-header";

const columnHelper = createColumnHelper<DataTableFeatures, SerializedItem>();

export const columns = columnHelper.columns([
  // columnHelper.accessor("id", {
  //   header: () => <div className="font-bold">Item ID</div>,
  //   cell: ({ row }) => {
  //     return <div>{row.getValue("id")}</div>;
  //   },
  // }),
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
  columnHelper.accessor("acquisition_date", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Acquisition Date" />
    ),
  }),
  columnHelper.accessor("expiry_date", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Expiry Date" />
    ),
  }),
  columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      // const item = row.original;

      return (
        <div className="flex flex-row gap-2">
          <Button variant="outline" onClick={() => {}}>
            <SquarePen /> Edit
          </Button>
          <Button variant="destructive" onClick={() => {}}>
            <Trash /> Delete
          </Button>
        </div>
      );
    },
  }),
]);

// -----------------------------------------------------
