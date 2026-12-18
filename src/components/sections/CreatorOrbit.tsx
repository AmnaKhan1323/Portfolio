import { useEffect, useRef, useState } from "react";

const BADGES = [
  { title: "Creator", proof: "Code with Amna", href: "https://www.instagram.com/code.with.amna", color: "#a78bfa" },
  { title: "Full-Stack Engineer", proof: "3 years experience", href: "https://www.linkedin.com/in/amna-khan-38843b204", color: "#915eff" },
  { title: "AI Builder", proof: "RAG / LLM products", href: "https://nexusai-seven-peach.vercel.app", color: "#38bdf8" },
  { title: "React · Next.js · TypeScript", proof: "Node · Python · FastAPI", href: "https://amnakhan1323.github.io/Portfolio/", color: "#818cf8" },
  { title: "500+ Users", proof: "35+ countries", href: "https://www.linkedin.com/in/amna-khan-38843b204", color: "#6366f1" },
  { title: "Live Products", proof: "NexusAI · SyncBoard · Sentinel · 35+ GitHub repos", href: "https://github.com/AmnaKhan1323?tab=repositories", color: "#7c6cf0" },
];

const SPARKLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 7) * 0.35}s`,
  size: 4 + (i % 3) * 3,
}));

const CreatorOrbit = () => {
  const [shown, setShown] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          BADGES.forEach((_, i) => {
            window.setTimeout(() => {
              setShown(i + 1);
            }, 350 + i * 650);
          });
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const orbiting = shown >= BADGES.length;

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-4 py-16 sm:py-20">
      <style>{`
        @keyframes co-orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes co-counter { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(-360deg); } }
        @keyframes co-pop { 0% { transform: translate(-50%,-50%) scale(0); opacity: 0; } 70% { transform: translate(-50%,-50%) scale(1.15); opacity: 1; } 100% { transform: translate(-50%,-50%) scale(1); opacity: 1; } }
        @keyframes co-twinkle { 0%,100% { opacity: .15; transform: scale(.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1.25) rotate(45deg); } }
        @keyframes co-ring { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes co-float { 0%,100% { transform: translate(-50%,-50%) translateY(0); } 50% { transform: translate(-50%,-50%) translateY(-8px); } }
        .co-orbiting { animation: co-orbit 46s linear infinite; }
        .co-orbiting .co-badge { animation: co-counter 46s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .co-orbiting, .co-orbiting .co-badge, .co-sparkle, .co-ring, .co-photo { animation: none !important; }
        }
      `}</style>

      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="co-sparkle pointer-events-none absolute rounded-full"
          style={{
            left: s.left, top: s.top, width: s.size, height: s.size,
            background: ["#915eff", "#a78bfa", "#38bdf8", "#7c6cf0"][i % 4],
            boxShadow: "0 0 8px rgba(145,94,255,.55)", opacity: 0.7,
            animation: `co-twinkle 2.4s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}

      <p className="text-center text-[13px] font-medium uppercase tracking-[0.18em] text-secondary">
        Creator, Code with Amna
      </p>
      <h2 className="mt-2 text-center text-[28px] font-bold tracking-tight text-white sm:text-[40px]">
        Proof, not promises.
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-secondary sm:text-base">
        Every claim around this photo links to its proof — open any badge to verify it yourself.
      </p>

      <div className="relative mx-auto mt-10 aspect-square w-[min(92vw,640px)]">
        {/* center photo */}
        <div
          className="co-photo absolute left-1/2 top-1/2 z-10 aspect-square w-[34%] sm:w-[36%] overflow-hidden rounded-full border-4 border-[#050816]"
          style={{
            transform: "translate(-50%,-50%)",
            background: "radial-gradient(circle at 50% 35%, #2a1b5e 0%, #12082e 55%, #050816 100%)",
            boxShadow: "0 0 60px rgba(145,94,255,.55)",
            animation: "co-float 5s ease-in-out infinite",
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}creator-cutout.png`}
            alt="Amna Khan, Creator of Code with Amna"
            className="h-full w-full object-cover"
            style={{ objectPosition: "38% 0%" }}
          />
        </div>

        {/* orbiting badges */}
        <div className={`absolute inset-0 ${orbiting ? "co-orbiting" : ""}`}>
          {BADGES.map((b, i) => {
            const angle = (i / BADGES.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 38; // % of container — badges fully clear of photo
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);
            if (i >= shown) return null;
            return (
              <a
                key={b.title}
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="co-badge group absolute z-20 block w-[24%] max-w-[160px] rounded-2xl px-3 py-2 text-center backdrop-blur-md transition-transform hover:scale-105 sm:px-4 sm:py-3"
                style={{
                  left: `${x}%`, top: `${y}%`,
                  transform: "translate(-50%,-50%)",
                  background: "rgba(13,10,31,.88)",
                  border: `1px solid ${b.color}99`,
                  boxShadow: `0 10px 30px -10px ${b.color}80`,
                  animation: orbiting ? undefined : "co-pop .55s cubic-bezier(.34,1.56,.64,1) both",
                }}
              >
                <span className="block text-[11px] font-extrabold leading-tight text-white sm:text-sm">{b.title}</span>
                <span className="mt-0.5 block text-[9px] leading-tight text-secondary sm:text-[11px]">{b.proof}</span>
                <span
                  className="mx-auto mt-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] sm:h-7 sm:w-7"
                  style={{ background: b.color, boxShadow: `0 0 12px ${b.color}` }}
                  aria-label={`Open proof for ${b.title}`}
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CreatorOrbit;
