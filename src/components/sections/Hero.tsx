import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { ComputersCanvas } from "../canvas";
import { config } from "../../constants/config";
import { Counter } from "../Reveal";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const PROOF_STATS = [
  { value: 3, suffix: "", label: "Years of experience", href: "https://www.linkedin.com/in/amna-khan-38843b204" },
  { value: 500, suffix: "+", label: "Production users", href: "https://www.linkedin.com/in/amna-khan-38843b204" },
  { value: 35, suffix: "+", label: "Countries served", href: "https://www.linkedin.com/in/amna-khan-38843b204" },
  { value: 35, suffix: "+", label: "GitHub repositories", href: "https://github.com/AmnaKhan1323?tab=repositories" },
];

const Hero = () => {
  return (
    <section className="relative mx-auto h-[86vh] min-h-[640px] w-full sm:h-screen">
      <div
        className={`absolute inset-0 top-[110px] z-10 mx-auto max-w-7xl ${styles.paddingX} pointer-events-none flex flex-row items-start gap-5`}
      >
        <div className="mt-5 flex flex-col items-center justify-center">
          <div className="h-4 w-4 rounded-full bg-[#915EFF] shadow-[0_0_18px_rgba(145,94,255,0.8)]" />
          <div className="violet-gradient h-40 w-[3px] rounded-full sm:h-72" />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="pointer-events-auto max-w-3xl"
        >
          <motion.p variants={item}>
            <span className="open-pill">
              <span className="open-dot" aria-hidden />
              Gurugram, India · Open to SDE-2 / Full-Stack roles
            </span>
          </motion.p>
          <motion.h1 variants={item} className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="hero-name-gradient">{config.hero.name}</span>
          </motion.h1>
          <motion.p variants={item} className={`${styles.heroSubText} mt-3`}>
            <span className="font-semibold text-white">{config.hero.p[0]}</span>
            <br className="hidden sm:block" /> {config.hero.p[1]}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="hero-cta-btn rounded-full bg-[#915EFF] px-8 py-3 text-[15px] font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7a4de0] hover:shadow-[#915EFF]/30"
            >
              Hire Me
            </a>
            <a
              href="https://drive.google.com/file/d/1T2sx8rV-JDPwUPwfZVGeqxLEk1Irbr_K/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#915EFF]/70 px-8 py-3 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#915EFF]/10"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
              </svg>
              Resume
            </a>
            <a
              href="#projects"
              className="rounded-full border border-white/20 px-8 py-3 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5"
            >
              View Projects
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex items-center gap-4">
            {[
              {
                label: "GitHub",
                href: "https://github.com/AmnaKhan1323",
                path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/amna-khan-38843b204",
                path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
              },
              {
                label: "Email",
                href: "mailto:amnakhan1323690@gmail.com",
                path: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="social-icon-link flex h-10 w-10 items-center justify-center rounded-full border border-[#915EFF]/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#915EFF] hover:bg-[#915EFF]/10"
                aria-label={s.label}
              >
                <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24" aria-hidden>
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 hidden max-w-xl grid-cols-4 gap-6 border-t border-white/10 pt-6 sm:grid"
          >
            {PROOF_STATS.map((stat) => (
              <a
                key={stat.label}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                aria-label={`${stat.value}${stat.suffix} ${stat.label} — open proof`}
              >
                <dd className="text-[26px] font-bold leading-none text-white transition-colors group-hover:text-[#a78bfa]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1.5 text-[12px] leading-snug text-secondary">
                  {stat.label}
                </dt>
              </a>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      <ComputersCanvas />

      <div className="xs:bottom-10 absolute bottom-8 z-10 flex w-full items-center justify-center sm:bottom-10">
        <a href="#about" aria-label="Scroll to about section">
          <div className="border-secondary flex h-[58px] w-[32px] items-start justify-center rounded-3xl border-[3px] p-2">
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatType: "loop" }}
              className="bg-secondary mb-1 h-2.5 w-2.5 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
