// Russel - Created the Tabs where the categories are found, showing the items under the category chosen.

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/Table/data-table";
import { columns } from "@/components/Table/columns";
import { SerializedItem } from "@/lib/mongo/pantry";

interface TabsComponentProps {
    data: SerializedItem[];
}

export function TabsComponent({ data }: TabsComponentProps) {

    // Para ma extract yung category name and maalis empty/null values
    const uniqueCategories = Array.from(
        new Set(
            data
                .map((item) => item.category_name?.trim())
                .filter((category): category is string => Boolean(category))
        )
    );

    return (
        <Tabs defaultValue="all-items" className="w-full">
            <TabsList>

                {/* All Items Category */}
                <TabsTrigger value="all-items">All Items</TabsTrigger>

                {/* Dynamic Created Categories */}
                {uniqueCategories.map((category) => (
                    <TabsTrigger key={category} value={category}>
                        {category}
                    </TabsTrigger>
                ))}
            </TabsList>

            {/* All Items */}
            <TabsContent value="all-items">
                <DataTable columns={columns} data={data} />
            </TabsContent>

            {/* Per Category */}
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