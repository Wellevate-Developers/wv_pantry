// Russel - Created the Tabs where the categories are found, showing the items under the category chosen.

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/Table/data-table";
import { columns } from "@/components/Table/columns";
import type { Category, SerializedItem } from "@/lib/mongo/pantry";

interface TabsComponentProps {
  data: SerializedItem[];
  categories?: Category[];
}

export function TabsComponent({ data, categories = [] }: TabsComponentProps) {
  const uniqueCategories = Array.from(
    new Set(
      [
        ...categories.map((cat) => cat.name?.trim()),
        ...data.map((item) => item.category_name?.trim()),
      ].filter((category): category is string => Boolean(category))
    )
  );

  return (
    <Tabs defaultValue="all-items" className="w-full">
      <TabsList>
        <TabsTrigger value="all-items">All Items</TabsTrigger>

        {uniqueCategories.map((category) => (
          <TabsTrigger key={category} value={category}>
            {category}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="all-items">
        <DataTable columns={columns} data={data} />
      </TabsContent>

      {uniqueCategories.map((category) => (
        <TabsContent key={category} value={category}>
          <DataTable
            columns={columns}
            data={data.filter(
              (item) => item.category_name?.trim() === category
            )}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
}