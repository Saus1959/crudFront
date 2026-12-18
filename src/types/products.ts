export interface IProducts {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  images: string[];
  stock: number;
  isAvailable: boolean;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

// То, что отправляется при создании
export type ProductInput = Omit<IProducts, "_id" | "createdBy" | "createdAt" | "updatedAt">;

export type ProductFormValues = Omit<ProductInput, "images"> & {
  images: File[];
};

// То, что отправляется при редактировании
export type ProductUpdate = Partial<ProductInput>;
