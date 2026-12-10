import type { Metadata } from "next";
import Cart from "../components/Cart";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our products",
};

export default function CartPage() {
  return <Cart />;
}
