/** Yuan Jose - Created the Navbar component **/

"use client";

import { useState } from "react";
import Link from "next/link";
import AddItemModal from "./AddItemModal";
import AddCategoryModal from "./AddCategoryModal";
import type { Category, SerializedItem } from "@/lib/mongo/pantry";

interface NavbarProps {
  categories?: Category[];
  onItemAdded?: (item: SerializedItem) => void;
  onCategoryAdded?: (category: Category) => void;
}

export default function Navbar({
  categories = [],
  onItemAdded,
  onCategoryAdded,
}: NavbarProps) {
  const [modal, setModal] = useState<"item" | "category" | null>(null);

  return (
    <>
      <header className="w-full bg-[#D1D1D1] text-black rounded-lg">
        <nav className="mx-auto flex w-full items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 text-3xl font-normal tracking-tight sm:text-5xl"
          >
            <img
              src="/Wellevate-logo.svg"
              alt="Wellevate Logo"
              className="h-12 w-auto sm:h-16"
            />
            <span>Pantry</span>
          </Link>
          <div className="flex items-center gap-6 sm:gap-10">
            <button
              type="button"
              onClick={() => setModal("item")}
              className="cursor-pointer text-base hover:opacity-70 sm:text-lg"
            >
              Add Item
            </button>
            <button
              type="button"
              onClick={() => setModal("category")}
              className="cursor-pointer text-base hover:opacity-70 sm:text-lg"
            >
              Add Category
            </button>
          </div>
        </nav>
      </header>

      <AddItemModal
        isOpen={modal === "item"}
        onClose={() => setModal(null)}
        categories={categories}
        onItemAdded={onItemAdded}
      />
      <AddCategoryModal
        isOpen={modal === "category"}
        onClose={() => setModal(null)}
        onCategoryAdded={onCategoryAdded}
      />
    </>
  );
}
