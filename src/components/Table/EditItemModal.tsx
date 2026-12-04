/** Lea - Added the Edit Modal for the Pantry Item **/

"use client";

import { useState } from "react";

export interface PantryItemInput {
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate?: string;
}

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  onEditItem?: (item: PantryItemInput) => void;
}

export function EditItemModal({
  isOpen,
  onClose,
  categories,
  onEditItem,
}: Readonly<EditModalProps>) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("pcs");
  const [expiryDate, setExpiryDate] = useState("");

  if (!isOpen) return null;

  const selectedCategory = category || categories[0] || "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onEditItem?.({
      name: name.trim(),
      category: selectedCategory,
      quantity: Number(quantity) || 1,
      unit: unit.trim() || "pcs",
      expiryDate: expiryDate || undefined,
    });
    setName("");
    setCategory("");
    setQuantity("1");
    setUnit("pcs");
    setExpiryDate("");
    onClose();
  };

  const inputClass =
    "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 text-black shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Edit Pantry Item</h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Item Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Jasmine Rice"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setCategory(e.target.value)}
              className={`${inputClass} bg-white`}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium">Quantity</label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Unit</label>
              <input
                type="text"
                placeholder="pcs, kg, cans"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Expiry Date (Optional)
            </label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
