import { Arrow } from "../svgs";

interface SocialLinkProps {
  heading: string;
  id: string;
  link: string | null;
}

const SocialLink: React.FC<SocialLinkProps> = ({ heading, id, link }) => {
  return (
    <div className="flex items-center w-full sm:w-[355px] my-2 md:my-5">
      <span className="mr-2">
        <Arrow />
      </span>
      <span className="font-semibold text-text">{heading}:</span>
      {link ? (
        <a href={link} className="ml-2 text-[#F68651]">
          {id}
        </a>
      ) : (
        <span className="ml-2">{id}</span>
      )}
    </div>
  );
};

export default SocialLink;
