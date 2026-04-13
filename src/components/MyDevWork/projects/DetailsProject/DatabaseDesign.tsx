import ImageCustome from "./ImageCustome";
import LabelDetailsProject from "./LabelDetailsProject";
interface IProps {
  img?: string;
}

const DatabaseDesign = ({ img }: IProps) => {
  return (
    <div className="flex flex-col gap-y-4 md:gap-y-10">
      <LabelDetailsProject
        className="text-xl md:text-3xl"
        content="Database design: "
      />
      <div className="flex justify-center items-center">
        <ImageCustome
          src={img || ""}
          width={1080}
          height={1080}
          className="w-full md:w-2/3 h-fit"
          alt="database"
        />
      </div>
    </div>
  );
};

export default DatabaseDesign;
