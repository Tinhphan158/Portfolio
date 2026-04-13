import { FiChevronsLeft } from "react-icons/fi";

const Education = () => {
  return (
    <div className="flex w-full flex-col justify-between border-[2px] border-white p-6 lg:py-10 lg:px-16 rounded-2xl">
      <p className="text-2xl font-bold text-primary-office">Education</p>
      <div className="flex gap-5 items-start mt-6 justify-between w-full">
        <div className="flex items-center justify-between">
          <ul className="text-white space-y-2 pl-2">
            <li>
              • Graduated in{" "}
              <span className="text-primary-office">April 2025</span>
            </li>
            <li>
              • Bachelor of{" "}
              <span className="text-primary-office">Software Engineering</span>{" "}
              from{" "}
              <span className="text-primary-office">
                University of Information Technology
              </span>{" "}
              (2021 - 2025).
            </li>
            <li>
              • GPA: <span className="text-primary-office">8.44 / 10</span> or{" "}
              <span className="text-primary-office">3.36 / 4.0</span>
            </li>
            <li>• Basic english communication skills.</li>
          </ul>
        </div>
        <div className="lg:flex lg:flex-col items-center gap-y-5 hidden">
          <span className="neon-text text-[60px]">EDUCATION</span>
          <FiChevronsLeft className="text-primary-office text-[160px] animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default Education;
