import { IItemLabel } from "@/lib/types";
import ItemContact from "./ItemContact";

interface IProps {
  listItems: IItemLabel[];
}

const ListInfoContact = ({ listItems = [] }: IProps) => {
  return (
    <div className="flex flex-col items-center space-y-14">
      <div className="flex text-[32px] md:text-[40px] font-bold gap-2">
        <span className="text-white">CONTACT</span>{" "}
        <span className="text-primary-office">ME</span>
      </div>
      <div className="flex flex-col items-center gap-5 w-full">
        {listItems.map((item, index) => (
          <ItemContact item={item} key={index} />
        ))}
      </div>
    </div>
  );
};

export default ListInfoContact;
