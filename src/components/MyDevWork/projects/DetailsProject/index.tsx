"use client";
import { ITEMS_PROJECTS } from "@/lib/const";
import { IItemProject } from "@/lib/types";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ContentProject from "./ContentProject";
import DatabaseDesign from "./DatabaseDesign";
import HeaderProject from "./HeaderProject";
import Repository from "./Repository";
import TimeOfProject from "./TimeOfProject";
import UsecaseDesign from "./UsecaseDesign";

const DetailsProjectPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState<IItemProject>();
  const router = useRouter();
  useEffect(() => {
    if (id) {
      setProject(ITEMS_PROJECTS[Number(id)]);
    }
  }, [id]);

  const handleBack = () => {
    router.back();
  };
  return (
    <div className="flex flex-col gap-y-10 md:gap-y-20 p-4">
      <HeaderProject title={project?.title} onBack={handleBack} />
      <div className="flex flex-col gap-y-5 md:gap-y-10 px-10 md:px-20">
        <ContentProject
          images={project?.images}
          description={project?.description}
        />

        <TimeOfProject
          timeStart={project?.timeStart}
          timeFinish={project?.timeFinish}
        />

        <Repository urlRepo={project?.urlGithub} />

        <UsecaseDesign usecases={project?.imgUsecase} />

        <DatabaseDesign img={project?.imgDatabase} />
      </div>
    </div>
  );
};

export default DetailsProjectPage;
