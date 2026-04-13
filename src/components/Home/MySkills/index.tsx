import { Marquee } from "@/components/ui/marquee";
import { IItemLabel } from "@/lib/types";
import ItemMarqueeSkill from "./ItemMarqueeSkill";

interface IProps {
  rowSkillFirst: IItemLabel[];
  rowSkillSecond: IItemLabel[];
}

const MySkills = ({ rowSkillFirst = [], rowSkillSecond = [] }: IProps) => {
  return (
    <div className="mt-10 flex flex-col gap-y-5 items-center">
      <div className="flex text-[40px] font-bold gap-2">
        <span className="text-white">MY</span>{" "}
        <span className="text-primary-office">SKILLS</span>
      </div>

      <div className="flex w-full max-w-[1320px] flex-col items-center justify-center overflow-hidden p-10">
        <Marquee pauseOnHover className="[--duration:20s]">
          {rowSkillFirst.map((item, index) => (
            <ItemMarqueeSkill key={index} item={item} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:20s]">
          {rowSkillSecond.map((item, index) => (
            <ItemMarqueeSkill key={index} item={item} />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default MySkills;
