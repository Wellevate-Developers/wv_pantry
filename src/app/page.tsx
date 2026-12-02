/** Lea Marie Somoson - Created Created Data Table **/

"use client";

import { columns } from "@/components/Table/columns";
import { DataTable } from "@/components/Table/data-table";
import { SerializedItem } from "@/lib/mongo/pantry";
import { formatDate } from "@/utils/date";
import { CardComponent } from "@/components/Card";
import { TabsComponent } from "@/components/Tabs";
import Navbar from "@/components/Navbar/navbar";

export const data: SerializedItem[] = [
  {
    id: "1",
    category_name: "Category A",
    name: "Item 1",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 50,
  },
  {
    id: "2",
    category_name: "Category B",
    name: "Item 2",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 10,
  },
  {
    id: "3",
    category_name: "Category C",
    name: "Item 3",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 25,
  },
  {
    id: "2",
    category_name: "Category B",
    name: "Item 2",
    acquisition_date: formatDate(formatDate(String(new Date()))),
    expiry_date: formatDate(formatDate(String(new Date()))),
    quantity: 10,
  },
  {
    id: "3",
    category_name: "Category C",
    name: "Item 3",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(formatDate(String(new Date()))),
    quantity: 25,
  },
  {
    id: "2",
    category_name: "Category B",
    name: "Item 2",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 10,
  },
  {
    id: "3",
    category_name: "Category C",
    name: "Item 3",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 25,
  },
  {
    id: "2",
    category_name: "Category B",
    name: "Item 2",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 10,
  },
  {
    id: "3",
    category_name: "Category C",
    name: "Item 3",
    acquisition_date: formatDate(String(new Date())),
    expiry_date: formatDate(String(new Date())),
    quantity: 25,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col font-aptos">
      <Navbar />
      <div className="flex flex-col gap-5 py-5 px-20">
        <CardComponent />
        <TabsComponent />
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}

// -----------------------------------------------------
