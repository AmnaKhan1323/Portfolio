import { useEffect, useRef, useState } from "react";

const BADGES = [
  { title: "Creator", proof: "Code with Amna", href: "https://codewithamna.vercel.app", color: "#ec4899" },
  { title: "Full-Stack Engineer", proof: "3 years experience", href: "https://amnakhan1323.github.io/Portfolio/", color: "#915eff" },
  { title: "AI Builder", proof: "RAG / LLM products", href: "https://nexusai-seven-peach.vercel.app", color: "#22d3ee" },
  { title: "React · Next.js · TypeScript", proof: "Node · Python · FastAPI", href: "https://github.com/AmnaKhan1323", color: "#fb923c" },
  { title: "500+ Users", proof: "35+ countries", href: "https://www.linkedin.com/in/amna-khan-38843b204", color: "#4ade80" },
  { title: "Live Products", proof: "NexusAI · SyncBoard · Sentinel · 35+ GitHub repos", href: "https://github.com/AmnaKhan1323", color: "#facc15" },
];

let audioCtx: AudioContext | null = null;
function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx?.state === "suspended") void audioCtx.resume();
}
function tone(freqFrom: number, freqTo: number, dur: number, gain = 0.12) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freqFrom, t);
  osc.frequency.exponentialRampToValueAtTime(freqTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + dur);
}
const popSound = () => tone(520, 980, 0.16, 0.14);
const clickSound = () => tone(880, 660, 0.08, 0.08);

const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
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
    const unlock = () => ensureAudio();
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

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
              popSound();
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
            background: ["#915eff", "#ec4899", "#22d3ee", "#facc15"][i % 4],
            boxShadow: "0 0 10px currentColor",
            animation: `co-twinkle 2.4s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}

      <h2 className="text-center text-3xl font-black text-white sm:text-4xl">
        Hi, I&apos;m <span className="text-[#915eff]">Amna Khan</span>
      </h2>
      <p className="mt-2 text-center text-sm text-secondary sm:text-base">
        Creator, Code with Amna · Full-Stack Software Engineer
      </p>

      <div className="relative mx-auto mt-10 aspect-square w-[min(92vw,640px)]">
        {/* rotating conic ring */}
        <div
          className="co-ring absolute left-1/2 top-1/2 aspect-square w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: "conic-gradient(from 0deg,#915eff,#ec4899,#22d3ee,#facc15,#4ade80,#915eff)",
            animation: "co-ring 9s linear infinite",
            filter: "blur(1px)", opacity: 0.9,
          }}
        />
        {/* center photo */}
        <div
          className="co-photo absolute left-1/2 top-1/2 z-10 aspect-square w-[50%] overflow-hidden rounded-full border-4 border-[#050816]"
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
            const radius = 44; // % of container — far from face
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);
            if (i >= shown) return null;
            return (
              <a
                key={b.title}
                href={b.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => { ensureAudio(); clickSound(); }}
                className="co-badge group absolute z-20 block w-[34%] max-w-[190px] rounded-2xl px-3 py-2 text-center backdrop-blur-md transition-transform hover:scale-105 sm:px-4 sm:py-3"
                style={{
                  left: `${x}%`, top: `${y}%`,
                  transform: "translate(-50%,-50%)",
                  background: "rgba(13,10,31,.88)",
                  border: `1.5px solid ${b.color}`,
                  boxShadow: `0 0 22px ${b.color}66`,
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
                  🔗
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
