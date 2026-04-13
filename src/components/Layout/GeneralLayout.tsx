"use client";
import useNavStore from "@/stores/navStore";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

const GeneralLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { setIndexActiveNav } = useNavStore();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") {
      setIndexActiveNav(0);
    } else if (pathname.includes("/about-me")) {
      setIndexActiveNav(1);
    } else if (pathname.includes("/my-dev-work")) {
      setIndexActiveNav(2);
    }
  }, [pathname]);

  return <div>{children}</div>;
};

export default GeneralLayout;
