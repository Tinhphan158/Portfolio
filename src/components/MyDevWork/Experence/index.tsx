import { ITEMS_EXPERIENCE } from "@/lib/const";
import ItemExperence from "./ItemExperence";

const Experence = () => {
  return (
    <div className="flex flex-col items-center gap-10">
      <h1 className="text-4xl font-bold">My Experence</h1>

      <div className="flex flex-col gap-10 border-[2px] p-5 md:p-10 rounded-lg w-full">
        {ITEMS_EXPERIENCE.map((item, index) => (
          <ItemExperence key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Experence;
