const ProjectFilter = ({ filterProjects, category }: any) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center items-center mb-8 px-4 md:font-bold text-sm md:text-lg">
      <button
        className={`${
          category === "All" ? "bg-primary" : ""
        } text-white border border-primary px-3 py-1 md:px-4 md:py-2 rounded-2xl transition-all duration-300 ease`}
        onClick={() => filterProjects("All")}
      >
        All
      </button>
      <button
        className={`${
          category === "Top" ? "bg-primary" : ""
        } text-white border border-primary px-3 py-1 md:px-4 md:py-2 rounded-2xl transition-all duration-300 ease`}
        onClick={() => filterProjects("Top")}
      >
        Top
      </button>
      <button
        className={`${
          category === "Medium" ? "bg-primary" : ""
        } text-white border border-primary px-3 py-1 md:px-4 md:py-2 rounded-2xl transition-all duration-300 ease`}
        onClick={() => filterProjects("Medium")}
      >
        Medium
      </button>
      <button
        className={`${
          category === "Small" ? "bg-primary" : ""
        } text-white border border-primary px-3 py-1 md:px-4 md:py-2 rounded-2xl transition-all duration-300 ease`}
        onClick={() => filterProjects("Small")}
      >
        Small
      </button>
    </div>
  );
};

export default ProjectFilter;
