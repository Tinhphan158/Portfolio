import { FiChevronsLeft } from "react-icons/fi";

const Strengths = () => {
  return (
    <div className="border-[2px] border-white p-6 lg:py-10 lg:px-16 rounded-2xl">
      <p className="text-2xl font-bold text-primary-office">
        Some skills you may know about yourself
      </p>
      <div className="flex gap-20 mt-2">
        <ul className="text-white mt-4 space-y-2 pl-2">
          <li>
            • Have previous internship experience in a few companies in a
            Frontend and Fullstack developer position. And currently I am
            working as
            <span className="text-primary-office">
              {" "}
              Fullstack developer at DTE Ventures
            </span>
            .
          </li>
          <li>
            • Have experience in Frontend development using{" "}
            <span className="text-primary-office">ReactJS</span>,{" "}
            <span className="text-primary-office">NextJS</span>.
          </li>
          <li>
            • Have experience in Mobile development using{" "}
            <span className="text-primary-office"> React Native</span>.
          </li>
          <li>
            • Have basic knowledge of backend with{" "}
            <span className="text-primary-office">Restful API</span>,{" "}
            <span className="text-primary-office">NodeJS</span>,{" "}
            <span className="text-primary-office">NestJS</span>,{" "}
            <span className="text-primary-office">Golang</span>. Database
            includes: <span className="text-primary-office">MongoDB</span>,{" "}
            <span className="text-primary-office">MySQL</span>,{" "}
            <span className="text-primary-office">Firebase</span>,{" "}
            <span className="text-primary-office">PostgreSQL</span>.
          </li>
          <li>
            • Fast-learner and use flexible many tools and model to support in
            work: <span className="text-primary-office">Git</span>,{" "}
            <span className="text-primary-office">Figma</span>,{" "}
            <span className="text-primary-office">Postman</span>,{" "}
            <span className="text-primary-office">Jira</span>,{" "}
            <span className="text-primary-office">Agile Scrum</span>.
          </li>
          <li>
            • Have experience using{" "}
            <span className="text-primary-office">Redux</span>,{" "}
            <span className="text-primary-office">Zustand</span>,{" "}
            <span className="text-primary-office">React Query</span>,{" "}
            <span className="text-primary-office">Tailwind CSS</span>,{" "}
            <span className="text-primary-office">Elasticsearch</span>,{" "}
            <span className="text-primary-office">JSON Web Token (JWT)</span>.
          </li>
          <li>• Good communication skill and team work.</li>
        </ul>
        <div className="lg:flex lg:flex-col items-center gap-y-5 hidden">
          <span className="neon-text text-[60px]">SKILLS</span>
          <FiChevronsLeft className="text-primary-office text-[160px] animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default Strengths;
