import ResumeCard from "./ResumeCard";
interface Subsections {
  title: string;
  tagline?: string;
  bullets?: string[];
  desc?: string;
  link?: string;
  link_title?: string;
  years?: string;
}
interface Item {
  section: string;
  subsections: Subsections[];
}
interface ResumeSectionProps {
  data: Item[];
}

const ResumeSection: React.FC<ResumeSectionProps> = ({ data }) => {
  return (
    <div className="w-full flex flex-col pr-0 lg:pr-10 xl:w-1/2">
      {data.map((item: Item, index: number) => (
        <div
          key={index}
          className={`w-full my-4 ${
            item.section == "Certifications" || item.section == "Education"
              ? "hidden lg:block"
              : ""
          }`}
        >
          <h2 className="text-text text-[20px] sm:text-[25px] font-medium mb-[11px]">
            {item.section}
          </h2>{" "}
          {/* Assuming section is a property in Item */}
          {item.subsections.map(
            (
              subsection: Subsections,
              index: number // Map over subsections
            ) => (
              <ResumeCard key={index} sub={subsection} />
            )
          )}
        </div>
      ))}
    </div>
  );
};

export default ResumeSection;
