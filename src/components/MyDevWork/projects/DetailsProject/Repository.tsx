import Link from "next/link";
import LabelDetailsProject from "./LabelDetailsProject";

interface IProps {
  urlRepo?: string;
}

const Repository = ({ urlRepo }: IProps) => {
  return (
    <div className="flex items-center gap-3">
      <LabelDetailsProject
        className="text-xl md:text-3xl"
        content="Repository: "
      />
      {urlRepo && urlRepo !== "No Public" ? (
        <Link
          href={urlRepo}
          className={`text-white text-xl md:text-3xl font-medium transition-all duration-500 underline underline-offset-4 hover:text-primary-office`}
        >
          Github
        </Link>
      ) : (
        <span className="select-none text-white text-xl md:text-3xl font-medium">
          No Public
        </span>
      )}
    </div>
  );
};

export default Repository;
