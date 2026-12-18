import { technologies } from "../../constants";

/**
 * Skill icons in their own symbol shape — no ball/planet.
 * Each logo is big, pops out in 3D (layered drop-shadows),
 * continuously swings/rotates in 3D and floats, staggered.
 */
const SkillIcons = () => (
  <ul className="grid grid-cols-3 gap-x-4 gap-y-10 px-2 py-8 sm:grid-cols-4 sm:gap-x-6 sm:px-6 lg:grid-cols-7">
    {technologies.map((tech, i) => (
      <li
        key={tech.name}
        className="skill-icon group flex flex-col items-center text-center"
      >
        <div className="skill-icon-stage">
          <img
            src={tech.icon}
            alt={tech.name}
            loading="lazy"
            draggable={false}
            className="skill-icon-img h-20 w-20 select-none object-contain sm:h-24 sm:w-24 lg:h-28 lg:w-28"
            style={{
              animationDelay: `${(i % 6) * 0.35}s`,
              animationDuration: `${4.6 + (i % 4) * 0.5}s`,
            }}
          />
          <span
            className="skill-icon-shadow"
            aria-hidden
            style={{
              animationDelay: `${(i % 6) * 0.35}s`,
              animationDuration: `${4.6 + (i % 4) * 0.5}s`,
            }}
          />
        </div>
        <span className="mt-4 text-[16px] font-semibold leading-snug text-white sm:text-[18px]">
          {tech.name}
        </span>
      </li>
    ))}
  </ul>
);

export default SkillIcons;
