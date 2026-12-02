"use client";

import { CardComponent } from "@/components/Card";
import { TabsComponent} from "@/components/Tabs";
import { TableComponent } from "@/components/Table";

export default function Home() {
  return (
    <div>
      <CardComponent />
      <TabsComponent />
      {/*<TableComponent />*/}
    </div>
  );
}
