"use client";

import { ITEMS_CONTACT, ITEMS_SKILL, ITEMS_SKILL_2 } from "@/lib/const";
import emailjs from "@emailjs/browser";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Notification, { EnumTypeNotification } from "../Shared/Notification";
import ContactMe from "./ContactMe";
import { FormDataMessage } from "./ContactMe/FormSendMessage";
import IntroduceInfomation from "./IntroduceInfomation";
import MySkills from "./MySkills";

const ScrollNavigateComponent = dynamic(
  () => import("../Shared/ScrollNavigateComponent"),
  { ssr: false }
);

const HomePageComponent = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleSendMessage = async (
    data: FormDataMessage,
    reset?: () => void
  ) => {
    try {
      setLoading(true);
      const formData = {
        title: data.name + " - " + data.email,
        email: data.email,
        message: data.message,
        to_email: "phantrongtinh1508@gmail.com",
      };
      if (
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID &&
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      ) {
        const response = await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          formData,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        );
        if (response && (response?.status === 200 || response?.text === "OK")) {
          Notification({
            type: EnumTypeNotification.SUCCESS,
            title: "Send message success.",
          });
          if (reset) {
            reset();
          }
        }
      }
    } catch (error) {
      console.log("error: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSeeCV = () => {
    router.push("/about-me?scrollTo=cv");
  };

  const handleSeeDevWork = () => {
    router.push("/my-dev-work");
  };

  return (
    <div className="text-white p-5 flex flex-col gap-10 items-center overflow-x-hidden">
      <Suspense fallback={<div>Loading...</div>}>
        <ScrollNavigateComponent
          idElement="contact"
          param="scrollTo"
          offsetTop={100}
        />
      </Suspense>
      <IntroduceInfomation
        onSeeCV={handleSeeCV}
        onSeeDevWork={handleSeeDevWork}
      />
      <MySkills rowSkillFirst={ITEMS_SKILL} rowSkillSecond={ITEMS_SKILL_2} />
      <ContactMe
        listItems={ITEMS_CONTACT}
        onSubmit={handleSendMessage}
        loading={loading}
      />
    </div>
  );
};

export default HomePageComponent;
