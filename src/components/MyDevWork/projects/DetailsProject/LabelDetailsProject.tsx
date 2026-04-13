import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface IProps {
  content?: ReactNode;
  className?: string;
}

const LabelDetailsProject = ({ content, className }: IProps) => {
  return (
    <label
      className={cn(`text-3xl text-primary-office font-medium`, className)}
    >
      {content}
    </label>
  );
};

export default LabelDetailsProject;
