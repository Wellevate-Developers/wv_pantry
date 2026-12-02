"use client";

import { CardComponent } from "@/components/Card";
import { TabsComponent} from "@/components/Tabs";
import { TableComponent } from "@/components/Table";
import Navbar from "@/components/Navbar/navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <CardComponent />
      <TabsComponent />
      {/*<TableComponent />*/}
    </div>
  );
}
