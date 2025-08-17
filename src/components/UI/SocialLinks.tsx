import SocialLink from "./SocialLink";

const links = [
  {
    heading: "Portfolio",
    id: "anisharma.in",
    link: null,
  },
  {
    heading: "LinkedIn",
    id: "anisharma002",
    link: "https://www.linkedin.com/in/anisharma002/",
  },
  {
    heading: "Github",
    id: "anisharma07",
    link: "https://github.com/anisharma07",
  },

  {
    heading: "Leetcode",
    id: "its_ani",
    link: "https://leetcode.com/u/its_ani/",
  },

  {
    heading: "Codeforces",
    id: "i_am_ani",
    link: "https://codeforces.com/profile/i_am_ani",
  },
  {
    heading: "Email",
    id: "anis42390@gmail.com",
    link: null,
  },
  // {
  //   heading: "City",
  //   id: "Sarkaghat, Mandi, H.P.",
  //   link: null,
  // },
  // {
  //   heading: "Open to work",
  //   id: "✔️",
  //   link: null,
  // },
];

const SocialLinks = () => {
  return (
    <div className="flex flex-wrap justify-start xl:justify-around mb-8 max-w-[1040px]">
      {links.map((link, index) => (
        <SocialLink
          key={index}
          heading={link.heading}
          id={link.id}
          link={link.link}
        />
      ))}
    </div>
  );
};

export default SocialLinks;
