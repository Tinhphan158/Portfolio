import { IItemProject } from "@/lib/types";
import Link from "next/link";
import CarouselImageProject from "../Experence/CarouselImageProject";

interface IProps {
  item: IItemProject;
  index: number;
}

const ItemProject = ({
  item: { images, title, description, urlGithub },
  index,
}: IProps) => {
  return (
    <div className="border flex flex-col justify-between gap-y-2 pt-4 pb-8 px-10 rounded-md shadow-md transition-all duration-500 shadow-primary-office hover:scale-105 hover:cursor-pointer">
      <div>
        <div className="p-4">
          <CarouselImageProject images={images} />
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-500 text-justify mt-2">{description}</p>
      </div>

      <div className="flex items-center gap-5 mt-4 justify-center">
        {urlGithub !== "No Public" && (
          <button className="mt-5 p-2 text-primary-office border-[2px] border-primary-office rounded-sm hover:bg-primary-office hover:text-black transition-colors duration-300">
            <Link href={urlGithub} className="text-base">
              View GitHub
            </Link>
          </button>
        )}
        <button className="mt-5 p-2 text-primary-office border-[2px] border-primary-office rounded-sm hover:bg-primary-office hover:text-black transition-colors duration-300">
          <Link href={`/my-dev-work/details/${index}`} className="text-base">
            View Details
          </Link>
        </button>
      </div>
    </div>
  );
};

export default ItemProject;
