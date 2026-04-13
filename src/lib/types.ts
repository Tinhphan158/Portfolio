import { ReactNode } from "react";

export interface IItemTopNav {
  content: string;
  href: string;
}

export interface IItemLabel {
  title: string;
  logo: ReactNode;
}

export interface IItemExperience {
  timeString: string;
  position: string;
  company: string;
  description: string;
}

export interface IItemProject {
  images: string[];
  title: string;
  urlGithub: string;
  description: string;
  thumbnail?: string;
  timeStart?: string;
  timeFinish?: string;
  imgUsecase?: string[];
  imgDatabase?: string;
}
