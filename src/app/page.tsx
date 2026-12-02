/** Lea Marie Somoson - Created Created Data Table + Displayed fetched data + Fixed UI layout**/

/** Yuan Jose - Connected the Item modal and Category modal to the Data Table **/

"use client";

import React, { useEffect, useState } from "react";
import type { Category, SerializedItem } from "@/lib/mongo/pantry";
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
];

type RawCategoryDoc = {
  _id?: string;
  id?: string;
  name: string;
};

type RawItemDoc = {
  _id?: string;
  id?: string;
  categoryId?: string;
  category_name?: string;
  name: string;
  acquisitionDate?: string;
  acquisition_date?: string;
  expiryDate?: string;
  expiry_date?: string;
  quantity: number;
};

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<SerializedItem[]>(data);

  const loadPantryData = async () => {
    try {
      const [catRes, itemRes] = await Promise.all([
        fetch("/api/category", { cache: "no-store" }),
        fetch("/api/item", { cache: "no-store" }),
      ]);

      const catDocs: RawCategoryDoc[] = catRes.ok ? await catRes.json() : [];
      const itemDocs: RawItemDoc[] = itemRes.ok ? await itemRes.json() : [];

      const mappedCategories: Category[] = Array.isArray(catDocs)
        ? catDocs.map((c) => ({
            id: c.id ?? String(c._id),
            name: c.name,
          }))
        : [];

      const categoryMap = new Map<string, string>();
      for (const cat of mappedCategories) {
        categoryMap.set(cat.id, cat.name);
      }

      if (Array.isArray(itemDocs) && itemDocs.length > 0) {
        const mappedItems: SerializedItem[] = itemDocs.map((item) => {
          const rawAcq =
            item.acquisition_date ?? item.acquisitionDate ?? String(new Date());
          const rawExp =
            item.expiry_date ?? item.expiryDate ?? String(new Date());
          const resolvedCategoryName =
            item.category_name ??
            (item.categoryId
              ? categoryMap.get(String(item.categoryId))
              : undefined) ??
            "Uncategorized";

          return {
            id: item.id ?? String(item._id),
            category_name: resolvedCategoryName,
            name: item.name,
            acquisition_date: formatDate(rawAcq),
            expiry_date: formatDate(rawExp),
            quantity: Number(item.quantity) || 0,
          };
        });

        setItems(mappedItems);
      }

      setCategories(mappedCategories);
    } catch (err) {
      console.error("Failed to load pantry data:", err);
    }
  };

  useEffect(() => {
    loadPantryData();
  }, []);

  const handleCategoryAdded = (newCategory: Category) => {
    setCategories((prev) =>
      prev.some((c) => c.id === newCategory.id || c.name === newCategory.name)
        ? prev
        : [...prev, newCategory],
    );
  };

  const handleItemAdded = (newItem: SerializedItem) => {
    setItems((prev) => [
      {
        ...newItem,
        acquisition_date: formatDate(newItem.acquisition_date),
        expiry_date: formatDate(newItem.expiry_date),
      },
      ...prev,
    ]);
  };

  return (
    <div className="flex flex-col gap-5 py-5 px-20 font-aptos">
      <Navbar
        categories={categories}
        onCategoryAdded={handleCategoryAdded}
        onItemAdded={handleItemAdded}
      />
      <div className="flex flex-col gap-5 py-5 px-20">
        <CardComponent data={data} />
        <TabsComponent data={items} />
      </div>
    </div>
  );
}
