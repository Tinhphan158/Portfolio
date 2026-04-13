import Image from "next/image";
import Experence from "./Experence";
import Projects from "./projects";

const MyDevWorkPage = () => {
  return (
    <div className="text-white p-5 flex flex-col gap-10 md:gap-16 items-center">
      <p className=" font-medium text-center text-primary-office text-[44px] mt-6 md:mt-8">
        MY DEV WORK
      </p>
      <Image
        src="/images/gif_dev.gif"
        className="w-[400px] h-[280px] rounded-lg"
        width={400}
        height={280}
        alt="gif dev"
      />
      <Experence />
      <Projects />
    </div>
  );
};

export default MyDevWorkPage;
