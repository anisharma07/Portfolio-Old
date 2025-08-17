import SocialLinks from "./UI/SocialLinks";
import Heading from "./UI/Heading";
import ImageLoading from "./UI/ImageLoading";
import Skills from "./Skills";

const About = () => {
  return (
    <div
      id="about"
      className="w-full bg-bg2 p-4 px-6 sm:p-10 text-[13px] sm:text-[16px] text-justify font-regular font-poppins leading-7 text-text-light"
    >
      <Heading heading="About" />
      <p className="mb-6">
        I am a Computer Science and Engineering undergraduate at the{" "}
        <a href="https://nith.ac.in" className="text-primary">
          National Institute of Technology Hamirpur
        </a>
        , with a strong passion for Full-stack development in Web and Android,
        Blockchain technologies, Artificial Intelligence & Machine Learning, and
        open source contribution. I am deeply interested in problem-solving
        through data structures and algorithms, and continuously work on
        sharpening my skills in competitive programming. Beyond academics and
        development, I enjoy playing{" "}
        <a
          href="https://www.chess.com/member/anisharama299324"
          className="text-primary"
        >
          chess
        </a>
        , exploring new tech stacks, and improving my typing speed through
        online typing tests.
      </p>
      <div className="flex flex-col-reverse xl:flex-row justify-between items-center sm:items-start gap-8 xl:gap-2 mb-8">
        <div className="w-full">
          <SocialLinks />
        </div>
        <div className="hidden lg:block">
          <ImageLoading
            src="/assets/images/hi2.gif"
            placeholder="/assets/images/hi2.gif"
            alt="Profile Image"
          />
        </div>
      </div>
      <Skills />
    </div>
  );
};

export default About;
