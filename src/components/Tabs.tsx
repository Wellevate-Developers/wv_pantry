// Russel - Created the tabs above the table, which shows the category.

import { TableComponent } from "@/components/Table";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"

export function TabsComponent() {
    return (

        <Tabs defaultValue="overview" className="w-full max-w-xs">
            <TabsList className="w-full rounded-xl bg-muted p-1">
                <TabsTrigger value="view-all" className="rounded-lg">View All</TabsTrigger>
                <TabsTrigger value="beverages" className="rounded-lg">Beverages</TabsTrigger>
                <TabsTrigger value="kapeng-barako" className="rounded-lg">Kapeng Barako</TabsTrigger>
            </TabsList>

            <TabsContent value="view-all">
                <TableComponent />
            </TabsContent>
            <TabsContent value="beverages">
                <TableComponent />
            </TabsContent>
            <TabsContent value="kapeng-barako">
                
            </TabsContent>
        </Tabs>
        
    )
}
// Russel
