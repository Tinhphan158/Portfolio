import { BiLogoPostgresql } from "react-icons/bi";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { FaCss3, FaGolang } from "react-icons/fa6";
import { IoLogoHtml5 } from "react-icons/io";
import { IoHomeOutline, IoLogoFirebase } from "react-icons/io5";
import { MdOutlineEmail, MdOutlinePhoneInTalk } from "react-icons/md";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiTypescript,
} from "react-icons/si";
import {
  IItemExperience,
  IItemLabel,
  IItemProject,
  IItemTopNav,
} from "./types";

export const ITEMS_NAV: IItemTopNav[] = [
  {
    content: "Home",
    href: "/",
  },
  {
    content: "About me",
    href: "/about-me",
  },
  {
    content: "Experience",
    href: "/my-dev-work",
  },
];

export const ITEMS_SKILL: IItemLabel[] = [
  {
    logo: <FaReact className="text-[80px]" />,
    title: "ReactJS",
  },
  {
    logo: <RiNextjsFill className="text-[80px]" />,
    title: "NextJS",
  },
  {
    logo: <RiTailwindCssFill className="text-[80px]" />,
    title: "Tailwind CSS",
  },
  {
    logo: <IoLogoHtml5 className="text-[80px]" />,
    title: "HTML",
  },
  {
    logo: <FaCss3 className="text-[80px]" />,
    title: "CSS",
  },
  {
    logo: <SiJavascript className="text-[80px]" />,
    title: "Javascript",
  },
  {
    logo: <SiTypescript className="text-[80px]" />,
    title: "Typescript",
  },
];

export const ITEMS_SKILL_2: IItemLabel[] = [
  {
    logo: <FaGolang className="text-[80px]" />,
    title: "Golang",
  },
  {
    logo: <IoLogoFirebase className="text-[80px]" />,
    title: "Firebase",
  },
  {
    logo: <SiMongodb className="text-[80px]" />,
    title: "MongoDB",
  },
  {
    logo: <BiLogoPostgresql className="text-[80px]" />,
    title: "PostgreSQL",
  },
  {
    logo: <SiNestjs className="text-[80px]" />,
    title: "NestJS",
  },
  {
    logo: <FaNodeJs className="text-[80px]" />,
    title: "NodeJS & ExpressJS",
  },
];

export const ITEMS_CONTACT: IItemLabel[] = [
  {
    logo: <IoHomeOutline className="text-2xl" />,
    title: "Go Vap, Ho Chi Minh City",
  },
  {
    logo: <MdOutlineEmail className="text-2xl" />,
    title: "phantrongtinh1508@gmail.com",
  },
  {
    logo: <MdOutlinePhoneInTalk className="text-2xl" />,
    title: "0379361210",
  },
];

export const ITEMS_EXPERIENCE: IItemExperience[] = [
  {
    timeString: "Dec 2024 - Present",
    position: "Fullstack Developer",
    company: "DTE VENTURES",
    description:
      "Participate in the project development and construction company product projects. Collaborate and contribute ideas with the UIUX team to build Figma for projects. Program and develop features in the project. Took on tasks, estimated timelines, managed work progress, daily meeting to report progress, and collaborated with QA. Contributed to a real-world project product of company. Work with NextJS, Tailwind CSS, TypeScript, Go, Shadcn UI, Zustand.",
  },
  {
    timeString: "Oct 2024 - Dec 2024",
    position: "Frontend Developer Intern",
    company: "TSP CARE SOLUTIONS",
    description:
      "I worked over 2 months on an HR management system that streamlines key HR functions, including attendance tracking, leave management, recruitment, and employee information management. The system enhances efficiency and accuracy by consolidating these features into a single, user-friendly platform. I worked with ReactJS, Tailwind CSS, TypeScript, Ant Design, Redux.",
  },
  {
    timeString: "Aug 2024 - Oct 2024",
    position: "Fullstack Developer Intern",
    company: "HPT VIETNAM CORPORATION",
    description:
      "Here I was trained in ReactJS, TypeScript, NodeJS, ElasticSearch and did training projects as requested by my mentor. The project includes user information management and release version information management.",
  },
];

export const ITEMS_PROJECTS: IItemProject[] = [
  {
    title: "ShipMate - Clothes Retailer Website",
    description:
      "Team project Using technology: Javascript, Bootstrap, MERN Stack(MongoDB, ExpressJs, ReactJS, NodeJs),Cloudinary and managing source code with Git. This is a sales support website for a store. Helps people order and pay through MOMO. In addition, there is an Admin agent that has the function of managing sales products, customers, statistics and issuing vouchers...",
    images: [
      "/orthers/data_project/project_1/images/ui/project_1_0.png",
      "/orthers/data_project/project_1/images/ui/project_1_1.jpg",
      "/orthers/data_project/project_1/images/ui/project_1_2.jpg",
      "/orthers/data_project/project_1/images/ui/project_1_3.jpg",
      "/orthers/data_project/project_1/images/ui/project_1_4.png",
      "/orthers/data_project/project_1/images/ui/project_1_5.jpg",
      "/orthers/data_project/project_1/images/ui/project_1_6.png",
      "/orthers/data_project/project_1/images/ui/project_1_7.png",
      "/orthers/data_project/project_1/images/ui/project_1_8.png",
      "/orthers/data_project/project_1/images/ui/project_1_9.png",
      "/orthers/data_project/project_1/images/ui/project_1_10.png",
      "/orthers/data_project/project_1/images/ui/project_1_11.png",
      "/orthers/data_project/project_1/images/ui/project_1_12.png",
      "/orthers/data_project/project_1/images/ui/project_1_13.png",
      "/orthers/data_project/project_1/images/ui/project_1_14.png",
      "/orthers/data_project/project_1/images/ui/project_1_15.png",
      "/orthers/data_project/project_1/images/ui/project_1_16.png",
      "/orthers/data_project/project_1/images/ui/project_1_17.png",
      "/orthers/data_project/project_1/images/ui/project_1_18.png",
      "/orthers/data_project/project_1/images/ui/project_1_19.png",
      "/orthers/data_project/project_1/images/ui/project_1_20.png",
    ],
    urlGithub:
      "https://github.com/quangnhanle/SE347.O12-Cong_Nghe_Web_Va_Ung_Dung",
    imgDatabase: "/orthers/data_project/project_1/images/database.png",
    thumbnail: "/orthers/data_project/project_1/images/thumbnail.png",
    timeStart: "10/2023",
    timeFinish: "01/2024",
    imgUsecase: [
      "/orthers/data_project/project_1/images/usecase/usecase_0.png",
      "/orthers/data_project/project_1/images/usecase/usecase_1.png",
    ],
  },
  {
    title: "GiveFun - Crowfunding website integrated WEB3",
    description:
      "A community crowdfunding website that allows users to post projects and receive support from backers. The platform integrates the creation and sale of perks in the form of NFTs, enabling users to own digital assets by supporting projects. Additionally, smart contracts are implemented to handle payments for perks using cryptocurrency. Project built with ReactJs, NestJs, Typescript, PostgreSQL, Solidity, TailwindCSS, Hardhat, ...",
    images: [
      "/orthers/data_project/project_2/images/ui/project_2_0.png",
      "/orthers/data_project/project_2/images/ui/project_2_1.png",
      "/orthers/data_project/project_2/images/ui/project_2_2.png",
      "/orthers/data_project/project_2/images/ui/project_2_3.png",
      "/orthers/data_project/project_2/images/ui/project_2_4.png",
      "/orthers/data_project/project_2/images/ui/project_2_5.png",
      "/orthers/data_project/project_2/images/ui/project_2_6.png",
      "/orthers/data_project/project_2/images/ui/project_2_7.png",
      "/orthers/data_project/project_2/images/ui/project_2_8.png",
      "/orthers/data_project/project_2/images/ui/project_2_9.png",
      "/orthers/data_project/project_2/images/ui/project_2_10.png",
      "/orthers/data_project/project_2/images/ui/project_2_11.png",
      "/orthers/data_project/project_2/images/ui/project_2_12.png",
      "/orthers/data_project/project_2/images/ui/project_2_13.png",
      "/orthers/data_project/project_2/images/ui/project_2_14.png",
      "/orthers/data_project/project_2/images/ui/project_2_15.png",
      "/orthers/data_project/project_2/images/ui/project_2_16.png",
      "/orthers/data_project/project_2/images/ui/project_2_17.png",
      "/orthers/data_project/project_2/images/ui/project_2_18.png",
      "/orthers/data_project/project_2/images/ui/project_2_19.png",
      "/orthers/data_project/project_2/images/ui/project_2_20.png",
      "/orthers/data_project/project_2/images/ui/project_2_21.png",
      "/orthers/data_project/project_2/images/ui/project_2_22.png",
      "/orthers/data_project/project_2/images/ui/project_2_23.png",
      "/orthers/data_project/project_2/images/ui/project_2_24.png",
      "/orthers/data_project/project_2/images/ui/project_2_25.png",
      "/orthers/data_project/project_2/images/ui/project_2_26.png",
      "/orthers/data_project/project_2/images/ui/project_2_27.png",
      "/orthers/data_project/project_2/images/ui/project_2_28.png",
      "/orthers/data_project/project_2/images/ui/project_2_29.png",
      "/orthers/data_project/project_2/images/ui/project_2_30.png",
    ],
    urlGithub: "https://github.com/QuiChua333/crowfunding_w3_fe",
    imgDatabase: "/orthers/data_project/project_2/images/database.png",
    thumbnail: "/orthers/data_project/project_2/images/thumbnail.png",
    timeStart: "10/2024",
    timeFinish: "01/2025",
    imgUsecase: [
      "/orthers/data_project/project_2/images/usecase/usecase_0.png",
    ],
  },
  {
    title:
      "SeaPort - Website for managing import and export of goods integrated with RPA",
    description:
      "The website is an online platform that helps support information management about import and export at seaports. There is RPA integration to automate management operations processes. Project built with ReactJs, ExpressJS, Javascript, MongoDB, TailwindCSS, Cloudinary, ...",
    images: [
      "/orthers/data_project/project_3/images/ui/project_3_0.png",
      "/orthers/data_project/project_3/images/ui/project_3_1.png",
      "/orthers/data_project/project_3/images/ui/project_3_2.png",
      "/orthers/data_project/project_3/images/ui/project_3_3.png",
      "/orthers/data_project/project_3/images/ui/project_3_4.png",
      "/orthers/data_project/project_3/images/ui/project_3_5.png",
      "/orthers/data_project/project_3/images/ui/project_3_6.png",
      "/orthers/data_project/project_3/images/ui/project_3_7.png",
      "/orthers/data_project/project_3/images/ui/project_3_8.png",
      "/orthers/data_project/project_3/images/ui/project_3_9.png",
      "/orthers/data_project/project_3/images/ui/project_3_10.png",
      "/orthers/data_project/project_3/images/ui/project_3_11.png",
      "/orthers/data_project/project_3/images/ui/project_3_12.png",
      "/orthers/data_project/project_3/images/ui/project_3_13.png",
      "/orthers/data_project/project_3/images/ui/project_3_14.png",
      "/orthers/data_project/project_3/images/ui/project_3_15.png",
      "/orthers/data_project/project_3/images/ui/project_3_16.png",
      "/orthers/data_project/project_3/images/ui/project_3_17.png",
      "/orthers/data_project/project_3/images/ui/project_3_18.png",
      "/orthers/data_project/project_3/images/ui/project_3_19.png",
      "/orthers/data_project/project_3/images/ui/project_3_20.png",
      "/orthers/data_project/project_3/images/ui/project_3_21.png",
    ],
    urlGithub: "https://github.com/21522683/DA2",
    imgDatabase: "/orthers/data_project/project_3/images/database.png",
    thumbnail: "/orthers/data_project/project_3/images/thumbnail.png",
    timeStart: "04/2024",
    timeFinish: "06/2024",
    imgUsecase: [
      "/orthers/data_project/project_3/images/usecase/usecase_0.png",
    ],
  },
  {
    title: "Shopping Mall - E-commerce Blockchain website using ATOK token",
    description:
      "This is an e-commerce website project built to help users use ATOK tokens to purchase the products and NFTs they want. There are 2 forms of payment transactions: using an ATOK account or connecting a wallet. The website supports connecting wallets such as: Metamask, Trust Wallet, Coin base, OKX, Safepal, Zerion, Keplr, Bitget, ... With popular features such as: Shopping cart, Shopping, Wallet payment, payment with Atok, Order history, Order tracking, Invoice, ...The project is built with Nextjs, Golang, Typescript, Tailwind CSS, Shadcn UI, Firebase.",
    images: [
      "/orthers/data_project/project_4/images/ui/project_4_0.png",
      "/orthers/data_project/project_4/images/ui/project_4_1.png",
      "/orthers/data_project/project_4/images/ui/project_4_2.png",
      "/orthers/data_project/project_4/images/ui/project_4_3.png",
      "/orthers/data_project/project_4/images/ui/project_4_4.png",
      "/orthers/data_project/project_4/images/ui/project_4_5.png",
      "/orthers/data_project/project_4/images/ui/project_4_6.png",
      "/orthers/data_project/project_4/images/ui/project_4_7.png",
      "/orthers/data_project/project_4/images/ui/project_4_8.png",
      "/orthers/data_project/project_4/images/ui/project_4_9.png",
      "/orthers/data_project/project_4/images/ui/project_4_10.png",
      "/orthers/data_project/project_4/images/ui/project_4_11.png",
      "/orthers/data_project/project_4/images/ui/project_4_12.png",
      "/orthers/data_project/project_4/images/ui/project_4_13.png",
      "/orthers/data_project/project_4/images/ui/project_4_14.png",
      "/orthers/data_project/project_4/images/ui/project_4_15.png",
      "/orthers/data_project/project_4/images/ui/project_4_16.png",
      "/orthers/data_project/project_4/images/ui/project_4_17.png",
      "/orthers/data_project/project_4/images/ui/project_4_18.png",
      "/orthers/data_project/project_4/images/ui/project_4_19.png",
      "/orthers/data_project/project_4/images/ui/project_4_20.png",
      "/orthers/data_project/project_4/images/ui/project_4_21.png",
      "/orthers/data_project/project_4/images/ui/project_4_22.png",
      "/orthers/data_project/project_4/images/ui/project_4_23.png",
      "/orthers/data_project/project_4/images/ui/project_4_24.png",
      "/orthers/data_project/project_4/images/ui/project_4_25.png",
    ],
    urlGithub: "No Public",
    imgDatabase:
      "/orthers/data_project/project_4/images/usecase/not_public.png",
    thumbnail: "/orthers/data_project/project_4/images/thumbnail.png",
    timeStart: "02/2025",
    timeFinish: "05/2025",
    imgUsecase: [
      "/orthers/data_project/project_4/images/usecase/not_public.png",
    ],
  },
  {
    title:
      "CMS Shopping Mall - CMS for E-commerce Blockchain website using ATOK token",
    description:
      "This is an admin page project for blockchain e-commerce website. Supports management of products, orders, advertising banners, Statistics. The project is built with Nextjs, Golang, Typescript, Tailwind CSS, Shadcn UI, Firebase.",
    images: [
      "/orthers/data_project/project_5/images/ui/project_5_0.png",
      "/orthers/data_project/project_5/images/ui/project_5_1.png",
      "/orthers/data_project/project_5/images/ui/project_5_2.png",
      "/orthers/data_project/project_5/images/ui/project_5_3.png",
      "/orthers/data_project/project_5/images/ui/project_5_4.png",
      "/orthers/data_project/project_5/images/ui/project_5_5.png",
      "/orthers/data_project/project_5/images/ui/project_5_6.png",
      "/orthers/data_project/project_5/images/ui/project_5_7.png",
      "/orthers/data_project/project_5/images/ui/project_5_8.png",
      "/orthers/data_project/project_5/images/ui/project_5_9.png",
      "/orthers/data_project/project_5/images/ui/project_5_10.png",
      "/orthers/data_project/project_5/images/ui/project_5_11.png",
      "/orthers/data_project/project_5/images/ui/project_5_12.png",
      "/orthers/data_project/project_5/images/ui/project_5_13.png",
      "/orthers/data_project/project_5/images/ui/project_5_14.png",
      "/orthers/data_project/project_5/images/ui/project_5_15.png",
      "/orthers/data_project/project_5/images/ui/project_5_16.png",
    ],
    urlGithub: "No Public",
    imgDatabase:
      "/orthers/data_project/project_5/images/usecase/not_public.png",
    thumbnail: "/orthers/data_project/project_5/images/thumbnail.png",
    timeStart: "03/2025",
    timeFinish: "05/2025",
    imgUsecase: [
      "/orthers/data_project/project_5/images/usecase/not_public.png",
    ],
  },
  {
    title:
      "ShipMate (Lalamove clone app) - Shipping and delivery application to track orders online on Map API",
    description:
      "ShipMate is a delivery app platform with 3 roles (Admin, Driver, Customer) inspired by popular delivery apps such as Lalamove, Ahamove. With basic features of delivery, tracking orders on map, placing orders, payment, vouchers, profile, register driver...Project built with React Native, Firebase, NestJS, Javascript, MongoDB, TailwindCSS, Cloudinary.",
    images: [
      "/orthers/data_project/project_6/images/ui/project_6_0.png",
      "/orthers/data_project/project_6/images/ui/project_6_1.png",
      "/orthers/data_project/project_6/images/ui/project_6_2.png",
      "/orthers/data_project/project_6/images/ui/project_6_3.png",
      "/orthers/data_project/project_6/images/ui/project_6_4.png",
      "/orthers/data_project/project_6/images/ui/project_6_5.png",
      "/orthers/data_project/project_6/images/ui/project_6_6.png",
    ],
    urlGithub: "https://github.com/21522683/lalamove_app",
    imgDatabase: "/orthers/data_project/project_6/images/database.png",
    thumbnail: "/orthers/data_project/project_6/images/thumbnail.png",
    timeStart: "04/2024",
    timeFinish: "07/2024",
    imgUsecase: [
      "/orthers/data_project/project_6/images/usecase/usecase_0.png",
      "/orthers/data_project/project_6/images/usecase/usecase_1.png",
      "/orthers/data_project/project_6/images/usecase/usecase_2.png",
    ],
  },
];
