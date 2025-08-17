import ResumeSection from "./UI/ResumeSection";
import { resume1, resume2 } from "../data";
import Heading from "./UI/Heading";

const Resume = () => {
  return (
    <div className="bg-bg2 font-poppins w-full p-4 sm:p-10">
      <Heading heading="Resume" />
      <div className="w-full min-h-screen flex flex-wrap">
        <ResumeSection data={resume1} />
        <ResumeSection data={resume2} />
      </div>
    </div>
  );
};

export default Resume;
