"use client";
import Image from "next/image";
import type { ProductCardProps } from "../types/index";
import { ButtonGreen } from "./ButtonGreen";
import { useCart } from "../context/CartContext";

function formatPrice(price: ProductCardProps["price"]) {
  if (!price) {
    return null;
  }

  const amount = price.unit_amount_decimal ?? price.unit_amount;
  if (amount === null) {
    return null;
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency.toUpperCase(),
  });
  const fractionDigits = formatter.resolvedOptions().maximumFractionDigits ?? 2;

  return formatter.format(Number(amount) / 10 ** fractionDigits);
}

export default function ProductCard({ product, price }: ProductCardProps) {
  const { addItem } = useCart();
  const formattedPrice = formatPrice(price);

  return (
    <div className="rounded-lg border border-gray-300 p-4 shadow-md">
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
      <ButtonGreen onClick={() => addItem(product)}>
        Add to Cart
      </ButtonGreen>
    </div>
  );
}
