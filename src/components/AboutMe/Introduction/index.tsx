import { FiCode } from "react-icons/fi";
import Education from "./Education";
import Opening from "./Opening";
import Strengths from "./Strengths";

const Introduction = () => {
  return (
    <div className="text-white flex flex-col w-full items-start gap-y-10">
      <div className="flex flex-col w-full">
        <div className="flex items-center gap-3 font-bold text-[32px] md:text-[40px] text-white">
          <FiCode className="md:mt-2.5 text-[30px] md:text-[46px]" />
          Introduction
        </div>
        <Opening />
      </div>
      <Strengths />
      <Education />
    </div>
  );
};

export default Introduction;
