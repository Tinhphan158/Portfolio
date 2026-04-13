import { ITEMS_PROJECTS } from "@/lib/const";
import ItemProject from "./ItemProject";

const Projects = () => {
  return (
    <div className="flex flex-col items-center gap-10">
      <h1 className="text-4xl font-bold">My Projects</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 w-full">
        {ITEMS_PROJECTS.map((item, index) => (
          <ItemProject key={index} item={item} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
