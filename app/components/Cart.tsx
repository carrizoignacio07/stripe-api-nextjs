"use client";
import { useCart } from "../context/CartContext";
// Components
import { ButtonRed } from "./ButtonRed";
import { ButtonGreen } from "./ButtonGreen";
import { FaRegTrashAlt } from "react-icons/fa";

export default function Cart() {
  const { items, addItem, removeItem } = useCart();
  console.log(items);
  return (
    <>
      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-2xl border border-default">
        <table className="w-full text-base text-center rtl:text-right text-body">
          <thead className="text-xl text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Product name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Price
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                <span className="sr-only">Edit</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((e) => {
              return (
                <tr
                  key={e.id}
                  className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {e.quantity}
                  </th>
                  <td className="px-6 py-4">{e.name}</td>
                  <td className="px-6 py-4">{e.default_price}</td>
                  <td className="px-6 py-4 text-right gap-2">
                    <div className="flex flex-row justify-center align-center gap-3">
                      <ButtonRed onClick={() => removeItem()}>-</ButtonRed>
                      <ButtonGreen onClick={() => addItem()}>+</ButtonGreen>
                      <FaRegTrashAlt />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
