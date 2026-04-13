import { IItemLabel } from "@/lib/types";
import React, { ReactNode } from "react";

interface IProps {
  item: IItemLabel;
}
const ItemContact = ({ item }: IProps) => {
  return (
    <div className="flex items-center gap-5 min-w-96">
      {item.logo}
      <span>{item.title}</span>
    </div>
  );
};

export default ItemContact;
