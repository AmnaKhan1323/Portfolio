import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TopicAnimation, type TopicKind } from "../TopicAnimation";
import { Reveal } from "../Reveal";

interface IServiceCard {
  index: number;
  title: string;
  kind?: string;
  description?: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title, kind, description }) => (
  <Reveal delay={index * 120} className="w-full xs:w-[260px]">
    <Tilt
      glareEnable
      tiltEnable
      tiltMaxAngleX={9}
      tiltMaxAngleY={9}
      glareColor="#915EFF"
      glareMaxOpacity={0.08}
      perspective={900}
      scale={1.02}
      transitionSpeed={1400}
    >
      <div className="premium-card w-full rounded-[20px]" style={{ transformStyle: "preserve-3d" }}>
        <div className="topic-panel px-4 pt-4" style={{ transform: "translateZ(24px)" }}>
          <TopicAnimation kind={(kind ?? "webdev") as TopicKind} className="h-[104px]" />
        </div>
        <div className="px-6 py-6" style={{ transform: "translateZ(16px)" }}>
          <h3 className="text-[19px] font-semibold leading-snug text-white">{title}</h3>
          {description && (
            <p className="mt-2.5 text-[14px] leading-[23px] text-secondary">{description}</p>
          )}
        </div>
      </div>
    </Tilt>
  </Reveal>
);

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-6 max-w-3xl text-[16px] leading-[29px] text-secondary sm:text-[17px] sm:leading-[30px]"
      >
        {config.sections.about.content}
      </motion.p>

      <div className="mt-14 flex flex-wrap gap-7 max-sm:justify-center sm:mt-16 sm:gap-8">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
