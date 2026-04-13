import { IItemLabel } from "@/lib/types";

interface IProps {
  item: IItemLabel;
}

const ItemMarqueeSkill = ({ item }: IProps) => {
  return (
    <div className="border-[2px] border-primary-office text-primary-office rounded-2xl p-5 flex items-center gap-5 md:h-40 w-[280px] transition-all hover:cursor-pointer hover:border-primary-office hover:text-primary-office hover:scale-105">
      {item.logo}
      <span className="text-xl md:text-3xl text-white">{item.title}</span>
    </div>
  );
};

export default ItemMarqueeSkill;
