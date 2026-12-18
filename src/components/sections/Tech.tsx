import Tilt from "react-parallax-tilt";

import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { Reveal } from "../Reveal";
import { styles } from "../../constants/styles";

const MARQUEE = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI",
  "PostgreSQL", "Redis", "Kafka", "WebSockets", "Docker", "Tailwind CSS",
  "RAG / LLM", "Vector Search", "CI/CD", "System Design",
];

const Tech = () => {
  return (
    <>
      <Reveal>
        <p className={styles.sectionSubText}>Core stack</p>
        <h2 className={styles.sectionHeadText}>Technologies.</h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-3 gap-4 sm:mt-14 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
        {technologies.map((technology, index) => (
          <Reveal key={technology.name} delay={(index % 6) * 80}>
            <Tilt
              tiltMaxAngleX={12}
              tiltMaxAngleY={12}
              glareEnable
              glareColor="#915EFF"
              glareMaxOpacity={0.1}
              perspective={700}
              scale={1.04}
              transitionSpeed={1200}
            >
              <div
                className="premium-card flex flex-col items-center gap-3 rounded-2xl px-3 py-6"
                style={{ transformStyle: "preserve-3d" }}
              >
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                  style={{ transform: "translateZ(26px)" }}
                  loading="lazy"
                />
                <span
                  className="text-center text-[13px] font-medium text-white sm:text-[14px]"
                  style={{ transform: "translateZ(16px)" }}
                >
                  {technology.name}
                </span>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="marquee mt-14" aria-hidden>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-[15px] font-medium tracking-wide text-secondary/70"
            >
              {name}
              <span className="ml-12 text-[#915eff]/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
