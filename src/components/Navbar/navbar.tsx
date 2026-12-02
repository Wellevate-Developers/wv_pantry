// Yuan Jose - Created Navbar component with AddItemModal and AddCategoryModal functionality


"use client";

import { useState } from "react";
import Link from "next/link";
import AddItemModal, { PantryItemInput } from "./AddItemModal";
import AddCategoryModal from "./AddCategoryModal";

export type { PantryItemInput };

interface NavbarProps {
  categories?: string[];
  onAddItem?: (item: PantryItemInput) => void;
  onAddCategory?: (category: string) => void;
}

export default function Navbar({
  categories = ["Grains", "Canned Goods", "Beverages", "Snacks", "Condiments"],
  onAddItem,
  onAddCategory,
}: NavbarProps) {
  const [modal, setModal] = useState<"item" | "category" | null>(null);

  return (
    <>
      <header className="w-full bg-[#E6E6E6] text-black">
        <nav className="mx-auto flex w-full items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3 text-3xl font-normal tracking-tight sm:text-5xl">
            <img src="/Wellevate-logo.svg" alt="Wellevate Logo" className="h-12 w-auto sm:h-16" />
            <span>Pantry</span>
          </Link>
          <div className="flex items-center gap-6 sm:gap-10">
            <button type="button" onClick={() => setModal("item")} className="cursor-pointer text-base hover:opacity-70 sm:text-lg">
              Add Item
            </button>
            <button type="button" onClick={() => setModal("category")} className="cursor-pointer text-base hover:opacity-70 sm:text-lg">
              Add Categories
            </button>
          </div>
        </nav>
      </header>

      <AddItemModal isOpen={modal === "item"} onClose={() => setModal(null)} categories={categories} onAddItem={onAddItem} />
      <AddCategoryModal isOpen={modal === "category"} onClose={() => setModal(null)} onAddCategory={onAddCategory} />
    </>
  );
}