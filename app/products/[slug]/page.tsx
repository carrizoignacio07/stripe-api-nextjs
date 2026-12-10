import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProductsData } from "../getProductsData";
import { productSlug } from "../../lib/productSlug";

interface Props {
  params: Promise<{ slug: string }>;
}
export const metadata: Metadata = {
  title: `Product Page`,
  description: "Browse our products",
};

export default async function Product({ params }: Props) {
  "use cache";
  const { slug } = await params;
  const { products } = await getProductsData();
  const product = products.find(
    (product) => productSlug(product.name) === slug,
  );
  if (!product) {
    notFound();
  }
  return (
    <>
      <Suspense fallback="Loading...">
        <section className="w-[85vw] h-[50vh] flex flex-row justify-evenly align-center gap-3">
          {product.images.map((img) => {
            return (
              <Image
                key={img}
                src={img}
                alt=""
                width={750}
                height={500}
              ></Image>
            );
          })}
          <div className="w-full h-full flex flex-col justify-start content-center gap-5">
            <h2 className="text-5xl flex-1">{product.name}</h2>
            <p className="text-base flex-2">{product.description}</p>
          </div>
        </section>
      </Suspense>
    </>
  );
}
