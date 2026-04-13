import ImageCustome from "./ImageCustome";
import LabelDetailsProject from "./LabelDetailsProject";

interface IProps {
  usecases?: string[];
}

const UsecaseDesign = ({ usecases }: IProps) => {
  return (
    <div className="flex flex-col gap-y-4 md:gap-y-10">
      <LabelDetailsProject
        className="text-xl md:text-3xl"
        content="Usecase system: "
      />
      <div className="flex flex-col justify-center items-center gap-y-5">
        {usecases &&
          usecases.map((item, index) => (
            <ImageCustome
              src={item}
              width={1080}
              height={1080}
              className="w-full md:w-2/3 h-fit"
              alt={`usecase ${index}`}
            />
          ))}
      </div>
    </div>
  );
};

export default UsecaseDesign;
