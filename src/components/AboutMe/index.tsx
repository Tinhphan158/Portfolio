"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import Introduction from "./Introduction";
import MyCV from "./MyCV";

const ScrollNavigateComponent = dynamic(
  () => import("../Shared/ScrollNavigateComponent"),
  { ssr: false }
);

const AboutMe = () => {
  return (
    <div className="flex flex-col w-full md:mt-10 gap-y-10 md:gap-y-16 p-10 md:p-0">
      <Suspense fallback={<div>Loading...</div>}>
        <ScrollNavigateComponent
          idElement="cv"
          param="scrollTo"
          offsetTop={100}
        />
      </Suspense>
      <p className=" font-medium text-center text-primary-office text-[44px] mt-6 md:mt-8">
        ABOUT ME
      </p>
      <Introduction />
      <MyCV />
    </div>
  );
};

export default AboutMe;
