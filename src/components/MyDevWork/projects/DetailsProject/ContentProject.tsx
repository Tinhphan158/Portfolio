import CarouselImageProject from "../../Experence/CarouselImageProject";
interface IProps {
  images?: string[];
  description?: string;
}
const ContentProject = ({ description, images = [] }: IProps) => {
  return (
    <div className="flex flex-col gap-y-10">
      <CarouselImageProject
        images={images}
        classNameImage="h-[200px] md:h-[400px]"
        classNameBtnNext="w-12 h-12 md:w-14 md:h-14 hover:text-black m-0"
        classNameBtnPrevious="w-12 h-12 md:w-14 md:h-14 hover:text-black m-0"
        className="px-2 md:px-10 rounded-sm"
      />
      <span className="text-base text-gray-500">{description}</span>
    </div>
  );
};

export default ContentProject;
