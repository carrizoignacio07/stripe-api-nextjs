"use client";
import Image from "next/image";
import Link from "next/link";
import type { CartItem, ProductCardProps } from "../types/index";
import { ButtonGreen } from "./ButtonGreen";
import { useCart } from "../context/CartContext";
import formatPrice from "../lib/formatPrice";
import { productSlug } from "../lib/productSlug";

export default function ProductCard({ product, price }: ProductCardProps) {
  const { addItem } = useCart();
  const formattedPrice = formatPrice(price);

  if (!price) {
    return null;
  }

  const item: CartItem = {
    ...product,
    ...price,
    currency: price.currency,
    product: price.product,
    unit_amount: price.unit_amount,
    unit_amount_decimal: price.unit_amount_decimal,
    quantity: 1,
  };
  if (!product || !price) {
    return null;
  }
  return (
    <article className="rounded-lg border border-gray-300 p-4 shadow-md">
      <Link href={`/products/${productSlug(product.name)}`} className="block">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            width={300}
            height={300}
            loading="eager"
          />
        ) : (
          <div
            role="img"
            aria-label={`${product.name}: imagen no disponible`}
            className="flex h-75 w-full items-center justify-center bg-gray-100 text-gray-500"
          >
            Imagen no disponible
          </div>
        )}
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>
        <p className="mt-2 text-lg font-bold">
          {formattedPrice ?? "Precio no disponible"}
        </p>
      </Link>
      <ButtonGreen onClick={() => addItem(item)}>Add to Cart</ButtonGreen>
    </article>
  );
}
