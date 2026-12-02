/** Yuan Jose - Created The Add Item Modal **/

"use client";

import { useState } from "react";
import type { Category, SerializedItem } from "@/lib/mongo/pantry";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  onItemAdded?: (item: SerializedItem) => void;
}

export default function AddItemModal({
  isOpen,
  onClose,
  categories,
  onItemAdded,
}: AddItemModalProps) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [expiryDate, setExpiryDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const selectedCategory =
    categories.find((c) => c.id === categoryId) ?? categories[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || !selectedCategory) return;
    setLoading(true);
    setError("");

    try {
      const nowIso = new Date().toISOString();
      const expiryIso = expiryDate
        ? new Date(expiryDate).toISOString()
        : nowIso;
      const qty = Number(quantity) || 1;

      const res = await fetch("/api/item", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryId: selectedCategory.id,
          name: trimmed,
          acquisitionDate: nowIso,
          expiryDate: expiryIso,
          quantity: qty,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.success === false) {
        throw new Error(data.message || data.error || "Failed to add item");
      }

      onItemAdded?.({
        id: data.item?.insertedId?.toString(),
        category_name: selectedCategory.name,
        name: trimmed,
        acquisition_date: nowIso,
        expiry_date: expiryIso,
        quantity: qty,
      });

      setName("");
      setCategoryId("");
      setQuantity("1");
      setExpiryDate("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error saving item");
    } finally {
      setLoading(false);
    }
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
          <h2 className="text-xl font-semibold">Add Pantry Item</h2>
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
              placeholder="e.g. Kapeng Barako"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              value={selectedCategory?.id ?? ""}
              onChange={(e) => setCategoryId(e.target.value)}
              className={`${inputClass} bg-white`}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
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
              <label className="mb-1 block text-sm font-medium">
                Expiry Date
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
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
              disabled={loading}
              className="cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
