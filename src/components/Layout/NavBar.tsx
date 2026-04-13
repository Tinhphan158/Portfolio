import React from "react";
import ItemNavBar from "./ItemNavBar";
import { cn } from "@/lib/utils";
import { IItemTopNav } from "@/lib/types";

interface IProps {
  className?: string;
  items: IItemTopNav[];
  indexActive?: number;
}
const NavBar = ({ items = [], className, indexActive = 0 }: IProps) => {
  return (
    <div className={cn("flex items-center gap-4 lg:gap-6", className)}>
      {items.map((item, index) => (
        <ItemNavBar
          key={index}
          content={item.content}
          href={item.href}
          isActive={index === indexActive}
        />
      ))}
    </div>
  );
};

export default NavBar;
