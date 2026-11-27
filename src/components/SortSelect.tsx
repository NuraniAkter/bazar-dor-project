"use client";

import { ListBox, Select } from "@heroui/react";
import type { Product } from "@/types/bazardor";

export type SortOrder = "default" | "asc" | "desc";

export function sortProducts(
  products: Product[],
  order: SortOrder,
): Product[] {
  if (order === "asc") {
    return [...products].sort((a, b) => Number(a.today) - Number(b.today));
  }
  if (order === "desc") {
    return [...products].sort((a, b) => Number(b.today) - Number(a.today));
  }
  return products;
}

interface SortSelectProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <Select
      id="sort-products"
      aria-label="দাম অনুযায়ী সাজান"
      className="w-48 sm:w-52"
      value={value}
      onChange={(next) => {
        if (next === "default" || next === "asc" || next === "desc") {
          onChange(next);
        }
      }}
    >
      <Select.Trigger className="rounded-xl border border-zinc-200 bg-white text-xs sm:text-sm">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          <ListBox.Item id="default" textValue="ডিফল্ট">
            ডিফল্ট
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="asc" textValue="দাম: কম থেকে বেশি">
            দাম: কম থেকে বেশি
            <ListBox.ItemIndicator />
          </ListBox.Item>
          <ListBox.Item id="desc" textValue="দাম: বেশি থেকে কম">
            দাম: বেশি থেকে কম
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
