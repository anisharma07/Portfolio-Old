"use client";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { Github } from "../../svgs";

interface ThreeDCardDemoProps {
  title: string;
  description: string;
  src: string;
  trylink: string;
  repolink: string | undefined;
  duration: string;
}

export function ThreeDCardDemo({
  title,
  description,
  src,
  trylink,
  repolink,
  duration,
}: ThreeDCardDemoProps) {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-bg2 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-[320px] sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem translateZ="50" className="text-xl font-bold text-text">
          {title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-text-light text-xs sm:text-sm max-w-sm mt-4 text-justify"
        >
          {description}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <img
            src={src}
            height="1000"
            width="1000"
            className="h-60 w-full object-contain rounded-xl group-hover/card:shadow-xl"
            alt="thumbnail"
          />
        </CardItem>
        <CardItem translateZ="40" className="w-full mt-4 flex justify-end">
          <p className="border border-text-light dark:border-white dark:text-white text-sm font-medium px-2 py-1 rounded-full hover:bg-text-light hover:text-bg2 transition-all duration-1000 ease-in-out">
            {duration}
          </p>
        </CardItem>
        <div className="flex justify-between items-center mt-20">
          <CardItem
            translateZ={20}
            className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
          >
            <a href={trylink} target="__blank">
              Try now →
            </a>
          </CardItem>
          {repolink != undefined && (
            <CardItem
              translateZ={20}
              className="rounded-full bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
            >
              <a href={repolink} target="__blank">
                <Github />
              </a>
            </CardItem>
          )}
        </div>
      </CardBody>
    </CardContainer>
  );
}
