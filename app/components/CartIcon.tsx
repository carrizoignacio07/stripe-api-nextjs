"use client";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useCart } from "../context/CartContext";

export default function CartIcon() {
  const { items } = useCart();

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="flex flex-row justify-between items-center gap-2">
      <MdOutlineShoppingCart />
      {totalItems}
    </div>
  );
}
