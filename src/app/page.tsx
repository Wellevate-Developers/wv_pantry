"use client";

import { CardComponent } from "@/components/Card";
import { TabsComponent} from "@/components/Tabs";
import React from "react";

import { TableComponent } from "@/components/Table";
import Navbar from "@/components/Navbar/navbar";

export default function Home() {
  return (
    <div>
      <CardComponent />
      <TabsComponent />
      {/*<TableComponent />*/}
      <Navbar />
      <TableComponent />
    </div>
  );
}