/** Lea Marie Somoson - Created Created Data Table **/

"use client";

import { createColumnHelper } from "@tanstack/react-table";
import { MoreHorizontal, SquarePen, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SerializedItem } from "@/lib/mongo/pantry";

import { type DataTableFeatures } from "./data-table-features";
import { DataTableColumnHeader } from "@/components/Table/data-table-column-header";

const columnHelper = createColumnHelper<DataTableFeatures, SerializedItem>();

export const columns = columnHelper.columns([
  // columnHelper.display({
  //   id: "select",
  //   header: ({ table }) => (
  //     <Checkbox
  //       checked={table.getIsAllPageRowsSelected()}
  //       indeterminate={
  //         table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
  //       }
  //       onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
  //       aria-label="Select all"
  //     />
  //   ),
  //   cell: ({ row }) => (
  //     <Checkbox
  //       checked={row.getIsSelected()}
  //       onCheckedChange={(value) => row.toggleSelected(!!value)}
  //       aria-label="Select row"
  //     />
  //   ),
  //   enableSorting: false,
  //   enableHiding: false,
  // }),
  columnHelper.accessor("id", {
    header: () => <div className="font-bold">Item ID</div>,
    cell: ({ row }) => {
      return <div>{row.getValue("id")}</div>;
    },
  }),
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
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" className="h-8 w-8 p-0" />}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              {/* <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(payment.id)}
              >
                Copy payment ID
              </DropdownMenuItem> */}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => {}}>
                <SquarePen /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Trash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  }),
]);

// -----------------------------------------------------
