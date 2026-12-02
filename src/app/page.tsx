"use client";

import React from "react";

import { TableComponent } from "@/components/Table";
import Navbar from "@/components/Navbar/navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <TableComponent />
    </div>
  );
}