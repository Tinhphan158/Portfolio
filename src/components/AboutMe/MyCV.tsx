import { TbFileCv } from "react-icons/tb";
import { useInView } from "react-intersection-observer";

const MyCV = () => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div
      id="cv"
      className="flex flex-col w-full items-start gap-y-6 md:gap-y-10"
      ref={ref}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4 font-bold text-[24px] md:text-[40px] text-white">
          <TbFileCv className="md:mt-2.5 text-[30px] md:text-[46px]" />
          My CV
        </div>
        <a
          href="/orthers/CV_FE.pdf"
          download="CV_FE.pdf"
          className="hover:cursor-pointer flex items-center justify-center hover:scale-105 group relative min-w-[140px] md:min-w-[180px] bg-primary-office text-black py-2 px-4 rounded-full font-medium overflow-hidden"
        >
          Download CV
          <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:[transform:skew(-12deg)_translateX(100%)] transition-transform duration-700 bg-white/20"></span>
        </a>
      </div>
      {inView ? (
        <iframe
          className="w-full min-h-[800px] md:min-h-[1580px] h-auto border-0"
          src="/orthers/CV_FE.pdf"
          title="CV PDF"
          tabIndex={-1}
          loading="lazy"
        />
      ) : (
        <div className="w-full min-h-[800px] md:min-h-[1200px] bg-gray-200 animate-pulse">
          Loading...
        </div>
      )}
    </div>
  );
};

export default MyCV;
