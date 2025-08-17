// import ProjectCard from "./UI/ProjectCard";
import projects from "./project";
import { useState } from "react";
import { AppleCardsCarouselDemo } from "./ui/Apple-carousel/AppleCard";
import ProjectFilter from "./UI/ProjectFilter";

const Projects = () => {
  // const initialState = 6;
  // const [visibleProjects, setVisibleProjects] = useState(6);

  // const loadMoreProjects = () => {
  //   setVisibleProjects((prevVisibleProjects) => prevVisibleProjects + 6);
  // };
  // const showLessProjects = () => {
  //   setVisibleProjects(initialState);
  // };
  const [showProject, setProjects] = useState(projects);
  const [category, setCategory] = useState("All");

  const filterProjects = (category: string) => {
    setCategory(category);
    if (category === "All") {
      setProjects(projects);
    } else {
      const filteredProjects = projects.filter(
        (project) => project.difficulty === category
      );
      setProjects(filteredProjects);
    }
  };
  return (
    <div
      id="projects"
      className="w-full min-h-screen bg-background text-text-light pt-20 pb-10 sm:p-10"
    >
      <div className={`flex flex-col`}>
        <span
          className={`text-3xl font-semibold mb-2 text-text text-center md:text-left`}
        >
          Projects
        </span>
        <span className="h-[4px] w-[40px] mb-4 bg-primary mx-auto md:mx-0"></span>
      </div>

      <div className="flex gap-8 flex-wrap justify-evenly mt-4">
        <ProjectFilter filterProjects={filterProjects} category={category} />
        <AppleCardsCarouselDemo projects={showProject} />
      </div>
    </div>
  );
};

export default Projects;
