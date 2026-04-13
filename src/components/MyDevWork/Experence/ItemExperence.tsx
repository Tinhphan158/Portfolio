import { IItemExperience } from "@/lib/types";
import React from "react";

interface IProps {
  item: IItemExperience;
}

const ItemExperence: React.FC<IProps> = ({
  item: { timeString, position, company, description },
}) => {
  return (
    <>
      {/* mobile */}
      <div className="flex flex-col gap-2 lg:hidden">
        <span className="text-xl">{timeString}</span>
        <span className="text-xl font-semibold text-primary-office">
          {position} <span className="text-white">-</span> {company}
        </span>
        <span className="text-base text-gray-300">{description}</span>
      </div>

      {/* desktop */}
      <div className="hidden lg:flex gap-6">
        <span className="text-xl min-w-[200px] text-end">{timeString}</span>
        <div className="flex flex-col gap-2 border-l-2 border-l-primary-office pl-6">
          <span className="text-xl text-primary-office">
            {position} <span className="text-white">-</span> {company}
          </span>
          <span className="text-base text-gray-300">{description}</span>
        </div>
      </div>
    </>
  );
};

export default ItemExperence;
