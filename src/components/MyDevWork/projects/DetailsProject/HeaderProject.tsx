import { IoChevronBackOutline } from "react-icons/io5";
import LabelDetailsProject from "./LabelDetailsProject";

interface IProps {
  title?: string;
  onBack?: () => void;
}

const HeaderProject = ({ title, onBack }: IProps) => {
  return (
    <div className="flex md:items-center justify-center relative px-18 md:px-28">
      <IoChevronBackOutline
        onClick={onBack}
        className="absolute left-4 top-0 md:left-0 md:top-0 text-primary-office text-xl md:text-3xl w-10 h-10 py-1 self-start rounded-full hover:cursor-pointer border-[2px] border-transparent transition-all duration-500 hover:border-primary-office"
      />
      <div className="flex justify-center gap-3">
        <label className="text-xl font-medium md:text-3xl text-primary-office">
          Project:{" "}
          <LabelDetailsProject
            className="text-white text-xl md:text-3xl"
            content={title}
          />
        </label>
      </div>
    </div>
  );
};

export default HeaderProject;
