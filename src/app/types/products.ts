export interface IProducts {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  discountPrice: number;
  category: string;
  images: string[];
  stock: number;
  isAvailable: boolean;
  __v: number;
  createdAt: string | any;
  updatedAt: string | any;
}
