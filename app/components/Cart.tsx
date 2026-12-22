"use client";
import { useCart } from "../context/CartContext";
import { ButtonRed } from "./ButtonRed";
import { ButtonGreen } from "./ButtonGreen";
import formatPrice from "../lib/formatPrice";

export default function Cart() {
  const { items, addItem, removeItem } = useCart();

  return (
    <>
      {items.length < 1 ? (
        <h2>No Products</h2>
      ) : (
        <section className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-2xl border border-default">
          <table className="w-full text-base text-center rtl:text-right text-body">
            <thead className="text-xl text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                  Product name
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Quantity
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Subtotal
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const formattedPrice = formatPrice({
                  currency: item.currency,
                  unit_amount: item.unit_amount,
                  unit_amount_decimal: item.unit_amount_decimal,
                });
                if (item.quantity === 0) return null;
                return (
                  <tr
                    key={item.id}
                    className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                    >
                      {item.name}
                    </th>
                    <td className="px-6 py-4">{item.quantity}</td>
                    <td className="px-6 py-4">{formattedPrice ?? "N/A"}</td>
                    <td className="px-6 py-4">
                      {item.unit_amount ? item.unit_amount * item.quantity : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-right gap-2">
                      <div className="flex flex-row justify-center align-center gap-3">
                        <ButtonRed onClick={() => removeItem(item.id, 1)}>-</ButtonRed>
                        <ButtonGreen onClick={() => addItem(item)}>+</ButtonGreen>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="text-xl text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th colSpan={4}>Total</th>
                <td className="p-2 gap-15">
                  <ButtonGreen>Buy</ButtonGreen>
                </td>
              </tr>
            </tfoot>
          </table>
        </section>
      )}
    </>
  );
}
