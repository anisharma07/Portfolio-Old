interface HeadingProps {
  heading: string;
  color?: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, color }) => {
  return (
    <>
      <div className={`flex flex-col mt-16 lg:mt-0`}>
        <span
          className={`text-3xl font-semibold mb-2 ${
            color ? `heading-color-white` : "text-text"
          } text-center md:text-left`}
        >
          {heading}
        </span>
        <span className="h-[4px] w-[40px] mb-4 bg-primary mx-auto md:mx-0"></span>
      </div>
      <div className="spacer h-[15px] w-full"></div>
    </>
  );
};

export default Heading;
