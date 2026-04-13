"use client";

import AtokIcon from "@/components/Shared/icons/AtokIcon";
import { IconVariable } from "@/components/Shared/icons/types";
import { cn } from "@/lib/utils";
import React from "react";
import { toast } from "sonner";

export enum EnumTypeNotification {
  ERROR = "ERROR",
  SUCCESS = "SUCCESS",
  INFO = "INFO",
  WARNING = "WARNING",
  NORMAL = "NORMAL",
}
type PositionNotification =
  | "top-center"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "bottom-center";

interface IProps {
  id?: string;
  type?: EnumTypeNotification;
  isNoIcon?: boolean;
  title: React.ReactNode | string;
  content?: React.ReactNode | string;
  duration?: number;
  position?: PositionNotification;
}

const notificationStyles = {
  [EnumTypeNotification.SUCCESS]: {
    borderColor: "border-green-500",
    backgroundColor: "bg-green-50",
    iconColor: "text-green-500",
    progressBarColor: "bg-green-500",
  },
  [EnumTypeNotification.ERROR]: {
    borderColor: "border-red-500",
    backgroundColor: "bg-red-50",
    iconColor: "text-red-500",
    progressBarColor: "bg-red-500",
  },
  [EnumTypeNotification.WARNING]: {
    borderColor: "border-yellow-500",
    backgroundColor: "bg-yellow-50",
    iconColor: "text-yellow-500",
    progressBarColor: "bg-yellow-500",
  },
  [EnumTypeNotification.INFO]: {
    borderColor: "border-blue-500",
    backgroundColor: "bg-blue-50",
    iconColor: "text-blue-500",
    progressBarColor: "bg-blue-500",
  },
  [EnumTypeNotification.NORMAL]: {
    borderColor: "border-gray-200",
    backgroundColor: "bg-white",
    iconColor: "text-gray-700",
    progressBarColor: "bg-gray-200",
  },
};

const Notification = ({
  id,
  type = EnumTypeNotification.SUCCESS,
  isNoIcon = false,
  title,
  content = "",
  duration = 2000,
  position = "top-right",
}: IProps) => {
  const { borderColor, backgroundColor, iconColor, progressBarColor } =
    notificationStyles[type] ||
    notificationStyles[EnumTypeNotification.SUCCESS];

  toast.custom(
    (idNotification) => (
      <div
        id={id}
        className={cn(
          "flex min-w-[360px] cursor-pointer items-start gap-2 rounded-lg border-4 p-4 shadow-toast backdrop-blur-[16px]",
          backgroundColor,
          borderColor
        )}
        onClick={() => toast.dismiss(idNotification)}
      >
        {!isNoIcon && (
          <AtokIcon
            icon={IconVariable.notification}
            className={`mt-[2px] ${iconColor}`}
          />
        )}
        <div className="flex flex-col gap-y-2">
          <h2 className="title-s text-black">{title}</h2>
          <p className="body-s text-gray-500">{content}</p>
        </div>
        <div
          className={cn(
            "animate-progress absolute bottom-0 left-0 mx-[1px] h-[3px] rounded-b-lg",
            progressBarColor
          )}
          style={{ "--duration": `${duration}ms` } as React.CSSProperties}
        ></div>
      </div>
    ),
    {
      duration,
      position,
    }
  );
  return null;
};

export default Notification;
