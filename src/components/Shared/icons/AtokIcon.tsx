import { IconVariable } from "@/components/Shared/icons/types";
import { renderICon } from "@/components/Shared/icons/renderIcon";

export interface IIconComponentProps {
  icon: IconVariable;
  onClick?: () => void;
  className?: string;
}

const AtokIcon = (props: IIconComponentProps) => {
  return (
    <div
      className={`${props.className} flex cursor-pointer items-center justify-center`}
      onClick={props.onClick}
    >
      {renderICon[props.icon]}
    </div>
  );
};

export default AtokIcon;
