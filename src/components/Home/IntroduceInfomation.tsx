import Image from "next/image";
import TypedText from "../Shared/TypedText";

interface IProps {
  onSeeCV?: () => void;
  onSeeDevWork?: () => void;
}

const IntroduceInfomation = ({ onSeeCV, onSeeDevWork }: IProps) => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-20 w-full mt-8 lg:mt-16">
      <div className="text-white flex flex-col items-center w-full md:items-start lg:w-1/2">
        <span className="font-bold text-[32px] lg:text-[40px] text-primary-office">
          HEY THERE,
        </span>
        <div className="flex items-center gap-2">
          <span className="font-bold text-[32px] lg:text-[40px]">I'm</span>
          <TypedText
            className="font-bold text-[32px] lg:text-[40px]"
            strings={["Phan Trong Tinh", "Frontend Developer"]}
          />
        </div>

        <span className="text-primary-gray-semibold mt-2 text-center">{`{ Javascript, Typescript, Golang, ReactJS, NextJS, React Native, NodeJS, NestJS... }`}</span>
        <p className="text-primary-gray mt-8 text-start">
          I started my career as a Front-end Developer from August 2024 and I
          have{" "}
          <span className="text-primary-office">
            more than 1 year of experience
          </span>{" "}
          in Front-end with
          <span className="text-primary-office">
            {" "}
            ReactJS, NextJS, React Native.
          </span>
        </p>
        <p className="text-primary-gray mt-3 text-start">
          I have experience developing{" "}
          <span className="text-primary-office">
            CMS, ERP, E-commerce projects.
          </span>
        </p>
        <p className="text-primary-gray mt-3 text-start">
          I always strive and work hard to become{" "}
          <span className="text-primary-office">
            a Fullstack developer in the future.
          </span>
        </p>
        <div className="flex items-center gap-5 mt-6 w-fit">
          <button
            onClick={onSeeDevWork}
            className="hover:cursor-pointer hover:scale-105 group relative min-w-[180px] bg-primary-office text-black py-2 px-4 rounded-full font-medium overflow-hidden"
          >
            See experience
            <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:[transform:skew(-12deg)_translateX(100%)] transition-transform duration-700 bg-white/20"></span>
          </button>
          <button
            onClick={onSeeCV}
            className="hover:cursor-pointer hover:scale-105 group relative min-w-[180px] bg-transparent border border-primary-office text-primary-office py-2 px-4 rounded-full font-medium overflow-hidden"
          >
            See my CV
            <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:[transform:skew(-12deg)_translateX(100%)] transition-transform duration-700 bg-white/20"></span>
          </button>
        </div>
      </div>
      <Image
        src={"/images/avatar.jpg"}
        height={300}
        width={300}
        priority={false}
        className="animation-hover-image w-[300px] h-[300px] p-2 object-cover"
        alt="avatar"
      />
    </div>
  );
};

export default IntroduceInfomation;
