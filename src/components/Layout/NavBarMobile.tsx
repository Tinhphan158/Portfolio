"use client";
import useClickOutside from "@/hooks/useClickOutside";
import { IItemTopNav } from "@/lib/types";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiAlignRight } from "react-icons/fi";

interface IProps {
  items: IItemTopNav[];
  indexActive?: number;
}

const NavBarMobile = ({ items = [], indexActive = 0 }: IProps) => {
  const [toggle, setToggle] = useState<boolean>(false);
  const [menuHeight, setMenuHeight] = useState<number>(0);
  const menuRef = useRef<any>(null);

  useEffect(() => {
    if (menuRef.current && toggle) {
      setMenuHeight(menuRef.current.scrollHeight);
    } else {
      setMenuHeight(0);
    }
  }, [toggle]);

  const handleClose = () => setToggle(false);

  useClickOutside(menuRef, () => {
    if (toggle) handleClose();
  });

  const handleClickNav = () => {
    handleClose();
  };

  return (
    <div ref={menuRef} className="relative select-none">
      <button className="md:hidden" onClick={() => setToggle(!toggle)}>
        <FiAlignRight className="text-primary-active text-[30px] ml-5 hover:cursor-pointer" />
      </button>
      <div
        className={`flex flex-col md:hidden items-start gap-5 border-[2px] border-primary-active fixed inset-x-5 top-14 bg-primary-bg rounded-2xl transition-all duration-300 ease-in-out overflow-hidden mt-3 p-4 ${
          toggle
            ? `max-h-[${menuHeight}px] opacity-100 `
            : "max-h-0 opacity-0 p-0 border-none gap-0"
        }`}
      >
        {items.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            onClick={handleClickNav}
            className={`text-white text-[16px] transition-all hover:cursor-pointer w-full py-1 px-2 rounded hover:bg-primary-active hover:text-black ${
              indexActive === index && "bg-primary-active text-black"
            }`}
          >
            {item.content}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NavBarMobile;
