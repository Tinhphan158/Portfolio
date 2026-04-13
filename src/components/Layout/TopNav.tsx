"use client";
import { ITEMS_NAV } from "@/lib/const";
import useNavStore from "@/stores/navStore";
import { useRouter } from "next/navigation";
import { FiLayers } from "react-icons/fi";
import NavBar from "./NavBar";
import NavBarMobile from "./NavBarMobile";

const TopNav = () => {
  const { indexActiveNav } = useNavStore();
  const router = useRouter();
  const handleContactMe = () => {
    router.push("/?scrollTo=contact");
  };
  const handleClickLogo = () => {
    router.push("/");
  };
  return (
    <div className="sticky z-50 top-0 inset-x-0 py-5 px-7 mx-3 flex items-center justify-between bg-primary-bg">
      <button
        onClick={handleClickLogo}
        className="flex items-center gap-4 md:min-w-[210px] hover:cursor-pointer"
      >
        <FiLayers className="text-primary-active text-[40px]" />
        <div className="md:flex md:flex-col hidden md:items-start">
          <span className="text-xl md:text-[22px] font-semibold text-primary-active">
            Phan Trọng Tính
          </span>
          <span className="text-white text-[12px] transition-colors hover:text-primary-active">
            Front-end Developer
          </span>
        </div>
      </button>
      <NavBar
        items={ITEMS_NAV}
        indexActive={indexActiveNav}
        className="hidden md:flex"
      />
      <div className="flex items-center md:min-w-[210px] justify-end">
        <button
          type="button"
          onClick={handleContactMe}
          className="group relative inline-flex items-center justify-center overflow-hidden border-[2px] rounded-full font-medium transition-all py-1.5 px-4 border-primary-active text-primary-active hover:cursor-pointer hover:scale-105"
        >
          <span className="text-[14px] md:text-base">Contact me</span>
          <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
            <div className="relative h-full w-8 bg-white/20"></div>
          </div>
        </button>
        <NavBarMobile items={ITEMS_NAV} indexActive={indexActiveNav} />
      </div>
    </div>
  );
};

export default TopNav;
