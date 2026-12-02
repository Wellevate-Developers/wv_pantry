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
  category_name: string;
  name: string;
  acquisition_date: string;
  expiry_date: string;
  quantity: number;
};

// -----------------------------------------------------
