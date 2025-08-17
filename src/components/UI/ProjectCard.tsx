import "./style.css";

interface ProjectCardProps {
  index: number;
  name: string;
  description: string;
  github: string | null;
  liveUrl: string;
  category: string;
  imgUrl: string;
  skills: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  name,
  description,
  github,
  liveUrl,
  category,
  imgUrl,
  skills,
}) => {
  return (
    <div className="relative flex flex-col text-text">
      <h1 className="text-[16px] font-bold mb-2">
        {index}. {name.toUpperCase()}
      </h1>
      <div className="w-[350px] sm:w-[375px] h-[212px] overflow-hidden flex relative rounded-xl project-box font-poppins">
        <img src={imgUrl} alt={name} />
        <div className="hidden">{category}</div>
        <div className="project-layer px-4 py-2">
          <p className="text-[15px] hidden">{description}</p>
          <p className="flex w-full flex-wrap gap-4 text-[13px]">
            {skills.map((skill, index) => (
              <p
                key={index}
                className="py-1 px-2 bg-primary rounded-full hidden"
              >
                {skill}
              </p>
            ))}
          </p>
          <div className="absolute bottom-[-100px] z-[10] project-links-svg left-0 w-full flex gap-8 justify-center items-center bg-primary p-2">
            <a href={github ? github : ""}>
              <svg
                className="w-[30px]"
                viewBox="0 0 35 33"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M17.5234 0.0449219C15.3461 0.0449219 13.1901 0.473778 11.1785 1.30701C9.16693 2.14023 7.33915 3.36151 5.79955 4.90111C2.69018 8.01048 0.943359 12.2277 0.943359 16.625C0.943359 23.9534 5.70184 30.1709 12.2841 32.3761C13.1131 32.5087 13.3784 31.9947 13.3784 31.5471V28.745C8.78574 29.7398 7.80751 26.5233 7.80751 26.5233C7.04483 24.6 5.96712 24.086 5.96712 24.086C4.45834 23.0581 6.08318 23.0912 6.08318 23.0912C7.74119 23.2073 8.61994 24.799 8.61994 24.799C10.0624 27.3192 12.4997 26.573 13.4447 26.1751C13.594 25.0974 14.025 24.3679 14.4893 23.9534C10.8085 23.5389 6.94535 22.113 6.94535 15.796C6.94535 13.9556 7.57539 12.48 8.6531 11.3028C8.4873 10.8883 7.90699 9.16397 8.8189 6.92565C8.8189 6.92565 10.2116 6.47799 13.3784 8.61682C14.6882 8.25206 16.1141 8.06968 17.5234 8.06968C18.9327 8.06968 20.3586 8.25206 21.6685 8.61682C24.8353 6.47799 26.228 6.92565 26.228 6.92565C27.1399 9.16397 26.5596 10.8883 26.3938 11.3028C27.4715 12.48 28.1015 13.9556 28.1015 15.796C28.1015 22.1296 24.2218 23.5223 20.5244 23.9368C21.1213 24.4508 21.6685 25.4622 21.6685 27.0041V31.5471C21.6685 31.9947 21.9337 32.5253 22.7793 32.3761C29.3616 30.1543 34.1035 23.9534 34.1035 16.625C34.1035 14.4477 33.6747 12.2917 32.8414 10.2801C32.0082 8.26849 30.7869 6.44072 29.2473 4.90111C27.7077 3.36151 25.8799 2.14023 23.8684 1.30701C21.8568 0.473778 19.7008 0.0449219 17.5234 0.0449219Z"
                  fill="white"
                />
              </svg>
            </a>
            <a href={liveUrl}>
              <svg
                className="project-links-svg w-[30px]"
                viewBox="0 0 35 31"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.3784 21.2764L24.9845 13.8153L13.3784 6.3543V21.2764ZM10.8914 30.3954V27.0794H4.25937C3.34747 27.0794 2.5671 26.755 1.91827 26.1061C1.26943 25.4573 0.944465 24.6764 0.943359 23.7634V3.86728C0.943359 2.95538 1.26833 2.17501 1.91827 1.52618C2.56821 0.877344 3.34858 0.552375 4.25937 0.55127H30.7875C31.6994 0.55127 32.4803 0.876239 33.1303 1.52618C33.7802 2.17612 34.1046 2.95649 34.1035 3.86728V23.7634C34.1035 24.6753 33.7791 25.4562 33.1303 26.1061C32.4814 26.7561 31.7005 27.0805 30.7875 27.0794H24.1555V30.3954H10.8914Z"
                  fill="white"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
