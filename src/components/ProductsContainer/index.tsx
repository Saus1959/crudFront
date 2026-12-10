import ProductCard from "@/components/ProductCard";
import { IProducts } from "@/types/products";

const ProductsContainer = ({ products }: { products: IProducts[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-5 py-10 ">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
};

export default ProductsContainer;
