import React from "react";

type TechStack = {
  title: string;
  skills: string[];
};

const techStacks: TechStack[] = [
  {
    title: "Languages",
    skills: [
      "https://img.shields.io/badge/c++-%2300599C.svg?style=for-the-badge&logo=c%2B%2B&logoColor=white",
      "https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
      "https://img.shields.io/badge/javascript-F0E68C?style=for-the-badge&logo=javascript&logoColor=black",
      "https://img.shields.io/badge/TypeScript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white",
      "https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white",
      "https://img.shields.io/badge/SQL-%2300758F.svg?style=for-the-badge&logo=postgresql&logoColor=white",
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      "https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB",
      "https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white",
      "https://img.shields.io/badge/TailwindCSS-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white",
      "https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white",
      "https://img.shields.io/badge/Flask-%23000000.svg?style=for-the-badge&logo=flask&logoColor=white",
      "https://img.shields.io/badge/Framer-black?style=for-the-badge&logo=framer&logoColor=blue",
    ],
  },
  {
    title: "Blockchain",
    skills: [
      "https://img.shields.io/badge/Polygon-8247E5?style=for-the-badge&logo=polygon&logoColor=white",
      "https://img.shields.io/badge/Chainlink-375BD2?style=for-the-badge&logo=chainlink&logoColor=white",
      "https://img.shields.io/badge/IPFS-65C2CB?style=for-the-badge&logo=ipfs&logoColor=white",
      "https://img.shields.io/badge/Metamask-F6851B?style=for-the-badge&logo=metamask&logoColor=white",
      "https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white",
      "https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white",
    ],
  },
  {
    title: "App Development",
    skills: [
      "https://img.shields.io/badge/Android%20Studio-3DDC84.svg?style=for-the-badge&logo=android-studio&logoColor=white",
      "https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB",
      "https://img.shields.io/badge/Zustand-0070F3?style=for-the-badge&logo=react&logoColor=white",
    ],
  },
  {
    title: "Databases",
    skills: [
      "https://img.shields.io/badge/Firebase-FFCA28.svg?style=for-the-badge&logo=firebase&logoColor=white",
      "https://img.shields.io/badge/SQL-%2300758F.svg?style=for-the-badge&logo=postgresql&logoColor=white",
      "https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white",
    ],
  },
  {
    title: "Design",
    skills: [
      "https://img.shields.io/badge/Photoshop-31A8FF.svg?style=for-the-badge&logo=adobe-photoshop&logoColor=white",
      "https://img.shields.io/badge/Illustrator-FF9A00.svg?style=for-the-badge&logo=adobe-illustrator&logoColor=white",
      "https://img.shields.io/badge/Figma-F24E1E.svg?style=for-the-badge&logo=figma&logoColor=white",
    ],
  },

  {
    title: "AI Technologies",
    skills: [
      "https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
      "https://img.shields.io/badge/Pillow-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
      "https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white",
      "https://img.shields.io/badge/Gemini Api-4285F4?style=for-the-badge&logo=google&logoColor=white",
      "https://img.shields.io/badge/OpenAI Api-000000?style=for-the-badge&logo=openai&logoColor=white",
    ],
  },
];

interface TechStackCardProps {
  title: string;
  skills: string[];
}

const TechStackCard: React.FC<TechStackCardProps> = ({ title, skills }) => (
  <div className="bg- border myCard border-[#2e2e2e] rounded-lg shadow-md p-6 w-72 text-center hover:transform hover:-translate-y-2 transition-transform">
    <h2 className="text-xl font-bold text-text-light mb-4">{title}</h2>
    <div className="flex flex-wrap justify-center items-center gap-4">
      {skills.map((url, idx) => (
        <img
          key={idx}
          src={url}
          alt={`${title} Skill ${idx}`}
          className="h-[24px]"
        />
      ))}
    </div>
  </div>
);

const TechStackGrid: React.FC = () => (
  <div className="p-8">
    <div className="flex flex-wrap justify-center gap-8">
      {techStacks.map((stack, idx) => (
        <TechStackCard key={idx} title={stack.title} skills={stack.skills} />
      ))}
    </div>
  </div>
);

export default TechStackGrid;
