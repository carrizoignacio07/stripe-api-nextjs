import { getProductData } from "./getProductData";
import { Suspense } from "react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}
export const metadata: Metadata = {
  title: `Product Page`,
  description: "Browse our products",
};

export default async function Product({ params }: Props) {
  "use cache";
  const { id } = await params;
  const product = await getProductData(id);
  // console.log(product);
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">
        Welcome to the Product {id} Page
      </h1>
      <p className="text-center text-lg">
        Discover our wide range of products.
      </p>
      <Suspense fallback="Loading...">
        <section className="grid grid-cols-1 gap-4 px-20 py-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          {/* <p>${product.price.toFixed(2)}</p> */}
        </section>
      </Suspense>
    </>
  );
}
