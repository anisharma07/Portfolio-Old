import { Github, Link, LinkedIn, Email, Insta } from "./svgs/index";
import {
  About,
  Contact,
  Home,
  Projects,
  Resume,
  // Skills,
} from "./svgs/sidelinks-svgs/index";
import SideLinkBtn from "./UI/SideLinkBtn";
interface SideMenuProps {
  isActive: boolean; // Explicitly define the type of isActive prop
  closeBtn: () => void; // Explicitly define the type of closeBtn prop
}

const SideMenu: React.FC<SideMenuProps> = ({ isActive, closeBtn }) => {
  return (
    <div
      id="side-menu"
      className={`fixed z-[100] top-0 ${
        isActive ? "left-0" : "left-[-320px]"
      } lg:left-0 flex flex-col py-10 w-[320px] h-[100dvh] overflow-auto text-gray-500 bg-neutral-950 transition-all duration-300 ease-in-out`}
    >
      <img
        loading="lazy"
        srcSet="/assets/images/my-github-profile.png"
        className="self-center w-[135px] h-[135px] rounded-full border-4 border-gray-500"
      />
      <div className="self-center mt-4 text-2xl font-bold text-white">
        Anirudh Sharma
      </div>
      <div className="social-links-div flex gap-2 mt-8 mx-auto ">
        <a href="https://www.linkedin.com/in/anisharma002/">
          <LinkedIn />
        </a>
        <a href="https://github.com/anisharma07">
          <Github />
        </a>
        <a href="mailto:anis42390@gmail.com">
          <Email />
        </a>
        <a href="https://instagram.com/anisharma_27">
          {" "}
          <Insta />
        </a>
        <a href="https://linktr.ee/its_me_ani">
          <Link />
        </a>
      </div>
      <div className="spacer w-full h-[20px]"></div>
      <SideLinkBtn title="Home" Svg={Home} to="hero" closeBtn={closeBtn} />
      <SideLinkBtn title="About" Svg={About} to="about" closeBtn={closeBtn} />
      <SideLinkBtn
        title="Resume"
        Svg={Resume}
        to="resume"
        closeBtn={closeBtn}
      />
      <SideLinkBtn
        title="Projects"
        Svg={Projects}
        to="projects"
        closeBtn={closeBtn}
      />
      <SideLinkBtn
        title="Contact"
        Svg={Contact}
        to="contact"
        closeBtn={closeBtn}
      />
    </div>
  );
};

export default SideMenu;
