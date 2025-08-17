import { Link } from "react-scroll";
interface SideLinkBtnProps {
  title: string;
  to: string; // Add a 'to' prop to dynamically target sections
  Svg: React.ElementType;
  closeBtn: () => void;
}

const SideLinkBtn: React.FC<SideLinkBtnProps> = ({
  title,
  to,
  Svg,
  closeBtn,
}) => {
  return (
    <Link
      activeClass="active"
      to={to}
      spy={true}
      smooth={true}
      duration={250}
      containerId="containerElement"
      className="mt-[5vh] ml-10 cursor-pointer"
      onClick={closeBtn}
    >
      <div className="sidebar-line-hover flex items-center gap-5 whitespace-nowrap text-xl font-[500] transition-all duration-200 ease-in-out">
        <Svg />
        <span style={{ position: "relative", display: "inline-block" }}>
          {title}
          <span className="underline-effect"></span>
        </span>
      </div>
    </Link>
  );
};

export default SideLinkBtn;
