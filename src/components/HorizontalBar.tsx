import HorizontalBarLink from "./UI/HorizontalBarLink";
// title to delay
const barItems = [
  {
    title: "Home",
    to: "hero",
    delay: 0.4,
  },
  {
    title: "About",
    to: "about",
    delay: 0.3,
  },
  {
    title: "Resume",
    to: "resume",
    delay: 0.2,
  },
  {
    title: "Projects",
    to: "projects",
    delay: 0.1,
  },
  {
    title: "Contact",
    to: "contact",
    delay: 0,
  },
];

const HorizontalBar = () => {
  return (
    <div className="flex lg:hidden justify-center items-center space-x-4 fixed top-3 left-0 right-0 z-[100]">
      <div className=" p-3 px-4 rounded-full flex gap-2 items-center justify-center">
        {barItems.map((item, index) => (
          <HorizontalBarLink
            key={index}
            title={item.title}
            to={item.to}
            delay={item.delay}
          />
        ))}
      </div>
    </div>
  );
};

export default HorizontalBar;
