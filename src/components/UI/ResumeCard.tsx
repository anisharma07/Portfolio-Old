import React from "react";
interface Subsections {
  title: string;
  tagline?: string;
  bullets?: string[];
  desc?: string;
  link?: string;
  link_title?: string;
  years?: string;
}
interface ResumeCardProps {
  sub: Subsections;
}
const ResumeCard: React.FC<ResumeCardProps> = ({ sub }) => {
  return (
    <div
      className="relative flex w-full h-auto pl-6 text-[13px] sm:text-[16px] text-text text-justify"
      data-aos="fade-up"
    >
      <div className="absolute top-1 left-[-7px] flex h-full flex-col items-center">
        <div className="cirle w-[20px] min-h-[20px] rounded-full border-[1.5px] border-primary"></div>
        <div className="line w-[1.5px] h-full bg-primary"></div>
      </div>
      <div className="flex flex-col">
        <h1 className="font-medium text-[16px] sm:text-[20px] leading-0 text-text-light">
          {sub.title}
        </h1>
        <div className=" font-[400] mb-4">
          {sub.years && (
            <p className="mt-2 font-raleway px-4 py-2 border border-text inline-block rounded-lg font-medium text-text">
              {sub.years}
            </p>
          )}
          {sub.tagline && (
            <p className="italic mt-2 font-medium text-text">{sub.tagline}</p>
          )}
          <div className="flex flex-col gap-2 mt-4 font-openSans ">
            {sub.bullets &&
              sub.bullets.map((bullet: string, index: number) => {
                return <p key={index}>• {bullet}</p>;
              })}
            {sub.desc && <p>{sub.desc}</p>}
          </div>
          {sub.link && sub.link_title && (
            <a
              href={sub.link}
              className="text-primary font-openSans font-medium"
            >
              {sub.link_title}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeCard;
