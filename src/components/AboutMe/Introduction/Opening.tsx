import TypedText from "@/components/Shared/TypedText";
import Image from "next/image";

const Opening = () => {
  return (
    <div className="flex flex-col items-center lg:flex-row justify-between w-full mt-4 lg:mt-10 gap-y-10 lg:gap-x-40 border-[2px] border-white p-6 lg:py-10 lg:px-16 rounded-2xl">
      <div className="flex flex-col items-center lg:items-start">
        <div className="flex font-bold text-[24px] gap-2.5 text-primary-office">
          I'm
          <TypedText
            className="font-bold text-[24px] text-primary-office"
            strings={["Phan Trong Tinh", "Frontend Developer"]}
          />
        </div>

        <span className="text-white mt-5">
          I started my career as a Front-end Developer from August 2024 and I
          have{" "}
          <span className="text-primary-office">
            more than 1 year of experience
          </span>{" "}
          in Front-end with{" "}
          <span className="text-primary-office">
            ReactJS, NextJS, React Native
          </span>
        </span>
        <span className="text-white mt-3">
          Have previous internship experience in a few companies in a Frontend
          and Fullstack developer position. And currently I am working as
          <span className="text-primary-office">
            {" "}
            Fullstack developer at DTE Ventures
          </span>
        </span>
        <span className="text-white mt-3">
          I have experience developing{" "}
          <span className="text-primary-office">
            CMS, ERP, E-commerce projects.
          </span>
        </span>
        <span className="text-white mt-3">
          I always strive and work hard to become{" "}
          <span className="text-primary-office">
            a Fullstack developer in the future.
          </span>
        </span>
      </div>
      <Image
        src={"/images/avatar.jpg"}
        height={300}
        width={300}
        className="rounded-full w-[300px] h-[300px] p-2 object-cover border-primary-office border-[8px]"
        alt="avatar"
      />
    </div>
  );
};

export default Opening;
