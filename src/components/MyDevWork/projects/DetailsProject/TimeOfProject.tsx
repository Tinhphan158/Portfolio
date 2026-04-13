import LabelDetailsProject from "./LabelDetailsProject";

interface IProps {
  timeStart?: string;
  timeFinish?: string;
}

const TimeOfProject = ({ timeStart, timeFinish }: IProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
      <LabelDetailsProject
        className="text-xl md:text-3xl"
        content="Development time: "
      />
      <LabelDetailsProject
        className="text-white text-xl md:text-3xl"
        content={`${timeStart} - ${timeFinish}`}
      />
    </div>
  );
};

export default TimeOfProject;
