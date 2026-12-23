import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { github } from "../../assets";
import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";
import { TopicAnimation, type TopicKind } from "../TopicAnimation";
import { Reveal } from "../Reveal";

const ProjectCard: React.FC<{ index: number } & TProject> = ({
  index,
  name,
  description,
  tags,
  image,
  kind,
  sourceCodeLink,
  liveLink,
}) => {
  return (
    <Reveal delay={(index % 2) * 120} className="w-full sm:w-[360px]">
      <Tilt
        glareEnable
        tiltEnable
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        glareColor="#915EFF"
        glareMaxOpacity={0.08}
        perspective={1000}
        scale={1.015}
        transitionSpeed={1400}
      >
        <article
          className="premium-card flex h-full w-full flex-col rounded-[20px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="topic-panel relative px-5 pt-5" style={{ transform: "translateZ(22px)" }}>
            <TopicAnimation kind={(kind ?? "code") as TopicKind} className="h-[128px]" />
            <img
              src={image}
              alt=""
              aria-hidden
              className="absolute right-4 top-4 h-9 w-9 rounded-lg bg-white/5 object-contain p-1"
              loading="lazy"
            />
          </div>

          <div className="flex flex-1 flex-col px-6 py-6" style={{ transform: "translateZ(14px)" }}>
            <h3 className="text-[21px] font-semibold leading-snug text-white">{name}</h3>
            <p className="mt-2.5 flex-1 text-[14px] leading-[23px] text-secondary">
              {description}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
              {tags.map((tag) => (
                <span key={tag.name} className={`text-[13px] font-medium ${tag.color}`}>
                  #{tag.name}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {liveLink && (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#915EFF] px-5 py-2 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7a4de0]"
                >
                  Live Demo ↗
                </a>
              )}
              {sourceCodeLink && (
                <a
                  href={sourceCodeLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#915EFF]/70 hover:bg-[#915EFF]/10"
                >
                  <img src={github} alt="" aria-hidden className="h-4 w-4 object-contain" />
                  Source
                </a>
              )}
            </div>
          </div>
        </article>
      </Tilt>
    </Reveal>
  );
};

const Works = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-6 max-w-3xl text-[16px] leading-[29px] text-secondary sm:text-[17px] sm:leading-[30px]"
        >
          {config.sections.works.content}
        </motion.p>
      </div>

      <div className="mt-14 flex flex-wrap gap-8 sm:mt-16">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>

      <Reveal className="mt-12">
        <a
          href="https://github.com/AmnaKhan1323?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#915EFF]/60 px-7 py-3 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#915EFF]/10"
        >
          Explore all 35+ repositories on GitHub ↗
        </a>
      </Reveal>
    </>
  );
};

export default SectionWrapper(Works, "projects");
