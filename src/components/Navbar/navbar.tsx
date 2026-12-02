/** Yuan Jose - Created The Navbar Component **/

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
      <header className="w-full px-6 sm:px-10 lg:px-16">
        <nav className="flex w-full flex-wrap items-center justify-between gap-4 rounded-xl bg-[#D9D9D9] px-6 py-4 text-black sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3 text-3xl font-normal tracking-tight transition-opacity hover:opacity-80 sm:text-5xl"
          >
            <img
              src="/Wellevate-logo.svg"
              alt="Wellevate Logo"
              className="h-8 w-auto sm:h-12"
            />
            <strong>
              <span>Pantry</span>
            </strong>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setModal("item")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-900/25 bg-white/85
               px-4 py-2.5 text-sm font-medium text-neutral-900 shadow-xs transition-all hover:border-neutral-900/50 hover:bg-white
                active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:px-5 sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
              <span>Add Item</span>
            </button>

            <button
              type="button"
              onClick={() => setModal("category")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm 
              font-medium text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-2 
              focus-visible:outline-offset-2 focus-visible:outline-neutral-900 sm:px-5 sm:text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
              <span>Add Category</span>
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
