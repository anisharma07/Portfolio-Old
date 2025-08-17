import { mirage } from "ldrs";

mirage.register();

const Loader = () => {
  return (
    <div className="absolute bg-[#181818] top-0 left-0 z-[10000] w-[100vw] h-[100svh] flex items-center justify-center">
      <l-mirage size="150" speed="1.4" color="#FF5900"></l-mirage>
    </div>
  );
};

export default Loader;
