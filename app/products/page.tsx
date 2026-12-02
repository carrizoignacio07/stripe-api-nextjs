import type { Metadata } from "next";
import ProductCard from "../components/ProductCard";
import { getProductsData } from "./getProductsData";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our products",
};

export default async function Products() {
  const { products, prices } = await getProductsData();

  return (
    <>
      <div>
        <h1 className="m-5 text-center text-3xl font-bold">
          Welcome to the Products Page
          <p className="text-center text-lg">
            Discover our wide range of products.
          </p>
        </h1>
      </div>
      {products.length === 0 ? (
        <p className="py-4 text-center">No hay productos disponibles.</p>
      ) : (
        <section className="grid grid-cols-1 gap-4 px-20 py-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {products.map((product) => {
            const defaultPrice = prices.find(
              (price) => price.id === product.default_price && price.active,
            );
            const productPrice =
              defaultPrice ??
              prices.find(
                (price) => price.product === product.id && price.active,
              ) ??
              null;

            return (
              <ProductCard
                key={product.id}
                product={product}
                price={productPrice}
              />
            );
          })}
        </section>
      )}
    </>
  );
}
