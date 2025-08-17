import { Link } from "react-scroll";
import { motion } from "framer-motion";
interface SideLinkBtnProps {
  title: string;
  to: string; // Add a 'to' prop to dynamically target sections
  delay: number;
}
// {
//   buttons.map((button, index) => (
//
//       <button
//         className={`text-white text-xs p-2 rounded ${
//           activeIndex === index ? "bg-primary" : "bg-gray-700"
//         }`}
//       >
//         {button}
//       </button>
//       {activeIndex === index && (
//         <motion.div
//           layoutId="underline"
//           className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded"
//         />
//       )}
//     </motion.div>
//   ));
// }
const HorizontalBarLink: React.FC<SideLinkBtnProps> = ({
  title,
  to,
  delay,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} // Start slightly below with opacity 0
      animate={{ opacity: 1, y: 0 }} // Animate to its original position
      transition={{
        delay: delay,
        type: "spring", // Use spring animation
        stiffness: 100, // Adjust stiffness for spring effect
        damping: 10, // Adjust damping for smoothness
      }}
      className="relative"
    >
      <Link
        activeClass="active"
        to={to}
        spy={true}
        smooth={true}
        duration={250}
        containerId="containerElement"
        className="cursor-pointer"
      >
        <div className="flex items-center whitespace-nowrap text-[11px] font-[500] transition-all duration-200 ease-in-out text-white underline-effect-2 border border-[#f5e8c780] rounded-md p-1 ">
          <span
            style={{
              position: "relative",
              display: "inline-block",
              color: "white",
            }}
          >
            {title}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

export default HorizontalBarLink;
