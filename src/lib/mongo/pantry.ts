// Charles David Vivas - Create Initial Category and Item

import { ObjectId } from "mongodb";

export type Category = {
  id: string;
  name: string;
};

export type Item = {
  id: string;
  categoryId: ObjectId;
  name: string;
  acquisitionDate: Date;
  expiryDate: Date;
  quantity: number;
};

export type SerializedItem = {
  id: string;
  categoryId: string;
  name: string;
  acquisitionDate: string;
  expiryDate: string;
  quantity: number;
};

// -----------------------------------------------------
