import type { ReactNode } from "react";

// Original textbook-figure topic scenes (shared style with Code with Amna).
// Each card rotates through tiny progress stories (2.8s each, crossfading):
// grey elements -> an accent travels through them -> a check marks completion.
// One accent per card (purple/blue palette), diagram centred with negative
// space, smooth easing, reduced-motion safe (see .ta-* in globals.css).

export type TopicKind =
  | "dsa" | "dbms" | "os" | "cn" | "webdev" | "ai" | "sql"
  | "system-design" | "aptitude" | "stories" | "puzzles" | "oop"
  | "roadmap" | "sheet" | "challenge" | "code"
  | "arrays" | "strings" | "linked-list" | "stack-queue" | "trees"
  | "graph" | "dp" | "sorting" | "binary-search" | "heap" | "trie"
  | "backtracking" | "greedy" | "hashing" | "recursion" | "bit"
  | "matrix" | "two-pointers" | "sliding-window" | "intervals"
  | "prefix-sum" | "union-find" | "security";

const ACCENT: Record<TopicKind, string> = {
  dsa: "#915eff", dbms: "#38bdf8", sql: "#38bdf8", os: "#818cf8",
  cn: "#60a5fa", webdev: "#915eff", ai: "#a78bfa",
  "system-design": "#818cf8", aptitude: "#38bdf8", stories: "#a78bfa",
  puzzles: "#60a5fa", oop: "#915eff", roadmap: "#915eff",
  sheet: "#38bdf8", challenge: "#a78bfa", code: "#818cf8",
  arrays: "#915eff", strings: "#a78bfa", "linked-list": "#818cf8",
  "stack-queue": "#915eff", trees: "#a78bfa", graph: "#818cf8",
  dp: "#915eff", sorting: "#a78bfa", "binary-search": "#818cf8",
  heap: "#915eff", trie: "#a78bfa", backtracking: "#818cf8",
  greedy: "#915eff", hashing: "#a78bfa", recursion: "#818cf8",
  bit: "#915eff", matrix: "#a78bfa", "two-pointers": "#818cf8",
  "sliding-window": "#915eff", intervals: "#a78bfa",
  "prefix-sum": "#818cf8", "union-find": "#915eff", security: "#a78bfa",
};

/** Exact-topic animation for a card/sheet/course title. Order matters. */
export function topicKindForTitle(title: string): TopicKind {
  const t = title.toLowerCase();
  if (/linked list/.test(t)) return "linked-list";
  if (/stack|queue|monotonic/.test(t)) return "stack-queue";
  if (/binary search|search on answer/.test(t)) return "binary-search";
  if (/sorting|cyclic sort|topological/.test(t)) return /topological/.test(t) ? "graph" : "sorting";
  if (/dynamic programming|knapsack|\bdp\b/.test(t)) return "dp";
  if (/trie/.test(t)) return "trie";
  if (/heap|priority queue|top-k/.test(t)) return "heap";
  if (/backtracking|permutation|combination|subset/.test(t)) return "backtracking";
  if (/greedy/.test(t)) return "greedy";
  if (/hash/.test(t)) return "hashing";
  if (/recursion/.test(t)) return "recursion";
  if (/bit|binary &|binary$/.test(t)) return "bit";
  if (/matrix|grid/.test(t)) return "matrix";
  if (/sliding window/.test(t)) return "sliding-window";
  if (/two pointer|fast.*slow|fast-slow/.test(t)) return "two-pointers";
  if (/interval/.test(t)) return "intervals";
  if (/prefix/.test(t)) return "prefix-sum";
  if (/union|disjoint/.test(t)) return "union-find";
  if (/dfs.*tree|tree.*dfs|tree traversal/.test(t)) return "trees";
  if (/graph|bfs|dfs|breadth|depth-first/.test(t)) return "graph";
  if (/tree|bst/.test(t)) return "trees";
  if (/string/.test(t)) return "strings";
  if (/array/.test(t)) return "arrays";
  if (/security|auth/.test(t)) return "security";
  if (/database|dbms|sql/.test(t)) return "dbms";
  if (/operating system|\bos\b/.test(t)) return "os";
  if (/network|computer network/.test(t)) return "cn";
  if (/oop|object-oriented|low-level design/.test(t)) return "oop";
  if (/system design/.test(t)) return "system-design";
  if (/web|react|html|full-stack|frontend|backend|api/.test(t)) return "webdev";
  if (/\bai\b|machine learning|llm|rag/.test(t)) return "ai";
  if (/aptitude|quant|logical|verbal|clock|calendar|probability|combinator|number theory|counting/.test(t)) return "aptitude";
  if (/puzzle|logic|balance|weighing|invariant|parity|sequence|pattern recognition|optimization|constraint/.test(t)) return "puzzles";
  if (/contest|challenge|streak/.test(t)) return "challenge";
  if (/interview|stories|story/.test(t)) return "stories";
  if (/roadmap|basics|fundamental|learn the/.test(t)) return "roadmap";
  if (/sheet|handbook|notes/.test(t)) return "sheet";
  if (/project|program|code|python|java|c\+\+/.test(t)) return "code";
  return "dsa";
}
const GREY = "#475569";
const FAINT = "#334155";

type P = { d: number }; // scene start delay (s)

function Scene({ index, total, children }: { index: number; total: number; children: ReactNode }) {
  return (
    <g
      className={total === 3 ? "ta-scene ta-scene-3" : "ta-scene"}
      style={{ animationDelay: `${index * 2.8}s` }}
    >
      {children}
    </g>
  );
}

function Node({ cx, cy, r = 7, d, step = 0 }: { cx: number; cy: number; r?: number } & P & { step?: number }) {
  return <circle className="ta-fill" cx={cx} cy={cy} r={r} style={{ animationDelay: `${d + step}s` }} />;
}
function Edge({ x1, y1, x2, y2, d, step = 0, len = 70 }: { x1: number; y1: number; x2: number; y2: number; len?: number } & P & { step?: number }) {
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={FAINT} strokeWidth="1.6" />
      <line
        className="ta-draw" x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ta-accent)"
        strokeWidth="1.8" strokeLinecap="round"
        style={{ animationDelay: `${d + step}s`, ["--ta-len" as string]: len }}
      />
    </>
  );
}
function Travel({ cx, cy, x, y, d, step = 0.15 }: { cx: number; cy: number; x: number; y: number; step?: number } & P) {
  return (
    <circle
      className="ta-travel" cx={cx} cy={cy} r="3.4" fill="var(--ta-accent)"
      style={{ animationDelay: `${d + step}s`, ["--ta-x" as string]: `${x}px`, ["--ta-y" as string]: `${y}px` }}
    />
  );
}
function Check({ cx, cy, d }: { cx: number; cy: number } & P) {
  return (
    <g className="ta-check" style={{ animationDelay: `${d}s` }}>
      <circle cx={cx} cy={cy} r="8" fill="var(--ta-accent)" />
      <path d={`M${cx - 3.6} ${cy} l2.6 2.6 l4.6 -5`} fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
function Bar({ x, h, d, step = 0, w = 11 }: { x: number; h: number; w?: number; step?: number } & P) {
  return (
    <rect
      className="ta-fill ta-grow" x={x} y={68 - h} width={w} height={h} rx="2.5"
      style={{ animationDelay: `${d + step}s` }}
    />
  );
}
function Box({ x, y, w, h, d, step = 0, rx = 5 }: { x: number; y: number; w: number; h: number; rx?: number; step?: number } & P) {
  return (
    <rect
      className="ta-stroke" x={x} y={y} width={w} height={h} rx={rx} fill="none" strokeWidth="1.7"
      style={{ animationDelay: `${d + step}s` }}
    />
  );
}
function Line({ x, y, w, d, step = 0 }: { x: number; y: number; w: number; step?: number } & P) {
  return <rect className="ta-fill" x={x} y={y} width={w} height="5" rx="2.5" style={{ animationDelay: `${d + step}s` }} />;
}
function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="7.5" letterSpacing="1.6" fill="#94a3b8" fontFamily="inherit">
      {children}
    </text>
  );
}

/* ---------------- DSA: graph / search / sort / window ---------------- */
function DsaScenes() {
  return (
    <>
      <Scene index={0} total={4}>
        <Edge x1={42} y1={42} x2={72} y2={22} d={0} step={0.1} len={36} />
        <Edge x1={72} y1={22} x2={104} y2={40} d={0} step={0.55} len={37} />
        <Edge x1={104} y1={40} x2={122} y2={62} d={0} step={1.0} len={26} />
        <Edge x1={42} y1={42} x2={70} y2={62} d={0} step={0.3} len={34} />
        <Node cx={42} cy={42} d={0} step={0} /><Node cx={72} cy={22} d={0} step={0.45} />
        <Node cx={70} cy={62} d={0} step={0.7} /><Node cx={104} cy={40} d={0} step={0.95} />
        <Node cx={122} cy={62} d={0} step={1.4} />
        <Travel cx={42} cy={42} x={80} y={20} d={0} />
        <Check cx={138} cy={20} d={0} /><Label x={80} y={82}>GRAPH TRAVERSAL</Label>
      </Scene>
      <Scene index={1} total={4}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i}>
            <Box x={26 + i * 16} y={34} w={13} h={18} d={2.8} step={i === 3 ? 0.9 : i < 3 ? 0.2 : 0.45} rx={3} />
            <Node cx={32.5 + i * 16} cy={43} r={2.6} d={2.8} step={i === 3 ? 1.0 : 0.3} />
          </g>
        ))}
        <path className="ta-fade" d="M80 24 l0 8 M75 28 l5 5 l5 -5" stroke="var(--ta-accent)" strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ animationDelay: "3.4s" }} />
        <Check cx={138} cy={20} d={2.8} /><Label x={80} y={74}>BINARY SEARCH</Label>
      </Scene>
      <Scene index={2} total={4}>
        {[38, 20, 48, 28, 56].map((h, i) => <Bar key={i} x={38 + i * 18} h={h} d={5.6} step={i * 0.22} />)}
        <line x1="30" y1="70" x2="132" y2="70" stroke={FAINT} strokeWidth="1.6" strokeLinecap="round" />
        <Check cx={138} cy={20} d={5.6} /><Label x={80} y={82}>SORTING</Label>
      </Scene>
      <Scene index={3} total={4}>
        {[26, 40, 32, 50, 36, 44].map((h, i) => <Bar key={i} x={32 + i * 17} h={h} d={8.4} step={0.3 + i * 0.16} />)}
        <rect className="ta-slide" x="28" y="12" width="54" height="60" rx="7" fill="none" stroke="var(--ta-accent)" strokeWidth="1.8" strokeDasharray="4 3"
          style={{ animationDelay: "8.4s", ["--ta-x" as string]: "52px" }} />
        <line x1="26" y1="70" x2="136" y2="70" stroke={FAINT} strokeWidth="1.6" strokeLinecap="round" />
        <Check cx={142} cy={18} d={8.4} /><Label x={80} y={82}>SLIDING WINDOW</Label>
      </Scene>
    </>
  );
}

/* ---------------- DBMS / SQL: query / join / index ---------------- */
function DbScenes() {
  const table = (d: number, x: number, rows: number, highlight: number) => (
    <>
      <Box x={x} y={16} w={52} h={46} d={d} step={0} />
      <rect className="ta-fill" x={x} y={16} width="52" height="10" rx="4" style={{ animationDelay: `${d}s` }} />
      {Array.from({ length: rows }).map((_, r) => (
        <Line key={r} x={x + 7} y={32 + r * 10} w={r === highlight ? 38 : 26} d={d} step={r === highlight ? 1.0 : 0.25 + r * 0.15} />
      ))}
    </>
  );
  return (
    <>
      <Scene index={0} total={3}>
        {table(0, 54, 3, 1)}
        <Travel cx={30} cy={42} x={24} y={0} d={0} />
        <Check cx={130} cy={24} d={0} /><Label x={80} y={80}>SELECT · WHERE</Label>
      </Scene>
      <Scene index={1} total={3}>
        {table(2.8, 18, 3, 1)}
        {table(2.8, 92, 3, 1)}
        <Edge x1={70} y1={42} x2={92} y2={42} d={2.8} step={0.7} len={22} />
        <Travel cx={70} cy={42} x={22} y={0} d={2.8} step={0.7} />
        <Check cx={140} cy={14} d={2.8} /><Label x={80} y={80}>JOIN</Label>
      </Scene>
      <Scene index={2} total={3}>
        <Edge x1={80} y1={22} x2={52} y2={42} d={5.6} step={0.2} len={34} />
        <Edge x1={80} y1={22} x2={108} y2={42} d={5.6} step={0.55} len={34} />
        <Edge x1={108} y1={42} x2={122} y2={62} d={5.6} step={0.95} len={24} />
        <Node cx={80} cy={22} d={5.6} step={0} /><Node cx={52} cy={42} d={5.6} step={0.4} />
        <Node cx={108} cy={42} d={5.6} step={0.8} /><Node cx={122} cy={62} d={5.6} step={1.25} />
        <Check cx={140} cy={18} d={5.6} /><Label x={72} y={82}>INDEX LOOKUP</Label>
      </Scene>
    </>
  );
}

/* ---------------- OS: scheduling / paging / states ---------------- */
function OsScenes() {
  return (
    <>
      <Scene index={0} total={3}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={24 + i * 6} y={22 + i * 15} w={34} h={11} d={0} step={i * 0.2} rx={5} />
            <Travel cx={62 + i * 6} cy={27.5 + i * 15} x={34 - i * 6} y={15 - i * 15} d={0} step={0.35 + i * 0.4} />
          </g>
        ))}
        <circle className="ta-stroke" cx="118" cy="42" r="15" fill="none" strokeWidth="1.8" style={{ animationDelay: "0.9s" }} />
        <Node cx={118} cy={42} r={4} d={0} step={1.1} />
        <Check cx={140} cy={16} d={0} /><Label x={80} y={82}>SCHEDULING</Label>
      </Scene>
      <Scene index={1} total={3}>
        {[0, 1, 2, 3].map((i) => (
          <Box key={i} x={30 + (i % 2) * 26} y={18 + Math.floor(i / 2) * 26} w={22} h={22} d={2.8} step={i * 0.3} />
        ))}
        <Edge x1={82} y1={40} x2={104} y2={40} d={2.8} step={0.8} len={22} />
        <Box x={106} y={24} w={32} h={32} d={2.8} step={1.1} />
        <Node cx={122} cy={40} r={4} d={2.8} step={1.3} />
        <Check cx={144} cy={14} d={2.8} /><Label x={80} y={82}>PAGING</Label>
      </Scene>
      <Scene index={2} total={3}>
        {["NEW", "READY", "RUN"].map((s, i) => (
          <g key={s}>
            <circle className="ta-stroke" cx={36 + i * 44} cy={40} r="15" fill="none" strokeWidth="1.8" style={{ animationDelay: `${5.6 + i * 0.45}s` }} />
            <Node cx={36 + i * 44} cy={40} r={3.4} d={5.6} step={i * 0.45} />
            <Label x={36 + i * 44} y={68}>{s}</Label>
            {i < 2 && <Edge x1={51 + i * 44} y1={40} x2={65 + i * 44} y2={40} d={5.6} step={0.25 + i * 0.45} len={14} />}
          </g>
        ))}
        <Check cx={140} cy={16} d={5.6} />
      </Scene>
    </>
  );
}

/* ---------------- Networks: packet / handshake / DNS ---------------- */
function CnScenes() {
  const ends = (d: number) => (
    <>
      <circle className="ta-stroke" cx="34" cy="42" r="12" fill="none" strokeWidth="1.8" style={{ animationDelay: `${d}s` }} />
      <circle className="ta-stroke" cx="126" cy="42" r="12" fill="none" strokeWidth="1.8" style={{ animationDelay: `${d + 0.9}s` }} />
      <Node cx={34} cy={42} r={3.6} d={d} step={0} />
      <Node cx={126} cy={42} r={3.6} d={d} step={1.15} />
    </>
  );
  return (
    <>
      <Scene index={0} total={3}>
        {ends(0)}
        <line x1="46" y1="42" x2="114" y2="42" stroke={FAINT} strokeWidth="1.6" strokeDasharray="3 4" />
        <Travel cx={46} cy={42} x={68} y={0} d={0} step={0.25} />
        <Travel cx={46} cy={36} x={68} y={0} d={0} step={0.6} />
        <Check cx={142} cy={18} d={0} /><Label x={80} y={76}>PACKET JOURNEY</Label>
      </Scene>
      <Scene index={1} total={3}>
        {ends(2.8)}
        {[30, 42, 54].map((y, i) => (
          <Edge key={y} x1={i % 2 ? 114 : 46} y1={y} x2={i % 2 ? 46 : 114} y2={y} d={2.8} step={0.2 + i * 0.4} len={68} />
        ))}
        <Check cx={142} cy={18} d={2.8} /><Label x={80} y={76}>TCP HANDSHAKE</Label>
      </Scene>
      <Scene index={2} total={3}>
        <Box x={22} y={30} w={40} h={24} d={5.6} step={0} />
        <Line x={29} y={39} w={26} d={5.6} step={0.15} />
        <Edge x1={62} y1={42} x2={92} y2={42} d={5.6} step={0.5} len={30} />
        <Travel cx={62} cy={42} x={30} y={0} d={5.6} step={0.5} />
        <Box x={94} y={28} w={42} h={28} d={5.6} step={0.95} />
        <Node cx={115} cy={42} r={4} d={5.6} step={1.2} />
        <Check cx={144} cy={16} d={5.6} /><Label x={80} y={76}>DNS LOOKUP</Label>
      </Scene>
    </>
  );
}

/* ---------------- Web dev: request / render / submit ---------------- */
function WebScenes() {
  const browser = (d: number) => (
    <>
      <Box x={42} y={14} w={76} h={52} d={d} step={0} rx={7} />
      <line x1="42" y1="27" x2="118" y2="27" stroke={FAINT} strokeWidth="1.6" />
      {[0, 1, 2].map((i) => <Node key={i} cx={50 + i * 10} cy={20.5} r={2.4} d={d} step={i * 0.18} />)}
    </>
  );
  return (
    <>
      <Scene index={0} total={3}>
        {browser(0)}
        <Line x={52} y={36} w={44} d={0} step={0.5} />
        <Line x={52} y={46} w={32} d={0} step={0.8} />
        <Line x={52} y={56} w={38} d={0} step={1.1} />
        <Check cx={134} cy={20} d={0} /><Label x={80} y={80}>RENDER</Label>
      </Scene>
      <Scene index={1} total={3}>
        <Box x={18} y={28} w={38} h={28} d={2.8} step={0} />
        <Box x={104} y={28} w={38} h={28} d={2.8} step={0.9} />
        <Edge x1={56} y1={36} x2={104} y2={36} d={2.8} step={0.3} len={48} />
        <Edge x1={104} y1={48} x2={56} y2={48} d={2.8} step={0.95} len={48} />
        <Travel cx={56} cy={36} x={48} y={0} d={2.8} step={0.3} />
        <Check cx={146} cy={16} d={2.8} /><Label x={80} y={76}>REQUEST · RESPONSE</Label>
      </Scene>
      <Scene index={2} total={3}>
        {browser(5.6)}
        <Box x={52} y={34} w={56} h={12} d={5.6} step={0.3} rx={4} />
        <rect className="ta-fill" x="62" y="52" width="36" height="10" rx="5" style={{ animationDelay: "6.5s" }} />
        <Check cx={134} cy={20} d={5.6} /><Label x={80} y={80}>FORM SUBMIT</Label>
      </Scene>
    </>
  );
}

/* ---------------- AI: forward pass / tokens / embeddings ---------------- */
function AiScenes() {
  const layers = [[40, [24, 60]], [80, [18, 42, 66]], [120, [30, 54]]] as const;
  return (
    <>
      <Scene index={0} total={3}>
        {layers[0][1].map((y1) => layers[1][1].map((y2) => (
          <line key={`${y1}-${y2}`} x1="40" y1={y1} x2="80" y2={y2} stroke={FAINT} strokeWidth="1.2" />
        )))}
        {layers[1][1].map((y1) => layers[2][1].map((y2) => (
          <line key={`${y1}-${y2}`} x1="80" y1={y1} x2="120" y2={y2} stroke={FAINT} strokeWidth="1.2" />
        )))}
        <Edge x1={40} y1={24} x2={80} y2={42} d={0} step={0.3} len={44} />
        <Edge x1={80} y1={42} x2={120} y2={30} d={0} step={0.85} len={42} />
        {layers.map(([x, ys], li) => ys.map((y) => <Node key={`${x}-${y}`} cx={x} cy={y} r={5.5} d={0} step={li * 0.5} />))}
        <Check cx={142} cy={16} d={0} /><Label x={80} y={82}>FORWARD PASS</Label>
      </Scene>
      <Scene index={1} total={3}>
        {[34, 52, 42, 60, 30].map((w, i) => (
          <rect key={i} className="ta-fill" x={26 + (i % 3) * 40} y={24 + Math.floor(i / 3) * 22} width={w * 0.55} height="13" rx="6.5"
            style={{ animationDelay: `${2.8 + i * 0.28}s` }} />
        ))}
        <Check cx={140} cy={18} d={2.8} /><Label x={80} y={76}>TOKEN STREAM</Label>
      </Scene>
      <Scene index={2} total={3}>
        {[[44, 30], [58, 48], [76, 36], [96, 54], [112, 28], [66, 62]].map(([cx, cy], i) => (
          <Node key={i} cx={cx} cy={cy} r={i === 2 ? 6 : 4} d={5.6} step={i === 2 ? 0.9 : i * 0.15} />
        ))}
        <circle className="ta-stroke ta-fade" cx="76" cy="40" r="24" fill="none" strokeWidth="1.6" strokeDasharray="4 4" style={{ animationDelay: "6.2s" }} />
        <Check cx={140} cy={18} d={5.6} /><Label x={80} y={82}>NEAREST MEANING</Label>
      </Scene>
    </>
  );
}

/* ---------------- System design: balancer / cache / queue ---------------- */
function DesignScenes() {
  return (
    <>
      <Scene index={0} total={3}>
        <Node cx={34} cy={42} r={8} d={0} step={0} />
        {[22, 42, 62].map((y, i) => (
          <g key={y}>
            <Edge x1={42} y1={42} x2={104} y2={y} d={0} step={0.25 + i * 0.35} len={66} />
            <Box x={106} y={y - 9} w={34} h={18} d={0} step={0.55 + i * 0.35} />
          </g>
        ))}
        <Check cx={146} cy={12} d={0} /><Label x={76} y={82}>LOAD BALANCER</Label>
      </Scene>
      <Scene index={1} total={3}>
        <Box x={18} y={30} w={36} h={24} d={2.8} step={0} />
        <Edge x1={54} y1={42} x2={78} y2={42} d={2.8} step={0.35} len={24} />
        <circle className="ta-stroke" cx="94" cy="42" r="16" fill="none" strokeWidth="1.8" style={{ animationDelay: "3.5s" }} />
        <Node cx={94} cy={42} r={4.5} d={2.8} step={0.95} />
        <line x1="110" y1="42" x2="132" y2="42" stroke={FAINT} strokeWidth="1.6" strokeDasharray="3 4" />
        <Check cx={142} cy={18} d={2.8} /><Label x={80} y={78}>CACHE HIT</Label>
      </Scene>
      <Scene index={2} total={3}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} className="ta-fill" x={24 + i * 17} y="34" width="13" height="16" rx="3"
            style={{ animationDelay: `${5.6 + i * 0.25}s` }} />
        ))}
        <Travel cx={96} cy={42} x={22} y={0} d={5.6} step={1.0} />
        <Box x={120} y={28} w={28} h={28} d={5.6} step={1.15} />
        <Check cx={146} cy={14} d={5.6} /><Label x={80} y={74}>QUEUE · WORKER</Label>
      </Scene>
    </>
  );
}

/* ---------------- Aptitude: series / clock / percentage ---------------- */
function AptitudeScenes() {
  return (
    <>
      <Scene index={0} total={3}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle className="ta-stroke" cx={32 + i * 24} cy={40} r="10" fill="none" strokeWidth="1.7" style={{ animationDelay: `${i * 0.3}s` }} />
            <Node cx={32 + i * 24} cy={40} r={3} d={0} step={i * 0.3} />
          </g>
        ))}
        <Check cx={142} cy={16} d={0} /><Label x={80} y={72}>NUMBER SERIES</Label>
      </Scene>
      <Scene index={1} total={3}>
        <circle className="ta-stroke" cx="80" cy="40" r="24" fill="none" strokeWidth="1.8" style={{ animationDelay: "2.8s" }} />
        <path className="ta-draw" d="M80 40 L80 24" stroke="var(--ta-accent)" strokeWidth="2.2" strokeLinecap="round"
          style={{ animationDelay: "3.1s", ["--ta-len" as string]: 16 }} />
        <path className="ta-draw" d="M80 40 L93 47" stroke="var(--ta-accent)" strokeWidth="2.2" strokeLinecap="round"
          style={{ animationDelay: "3.7s", ["--ta-len" as string]: 15 }} />
        <Node cx={80} cy={40} r={3} d={2.8} step={0.2} />
        <Check cx={126} cy={18} d={2.8} /><Label x={80} y={80}>CLOCK ANGLE</Label>
      </Scene>
      <Scene index={2} total={3}>
        <rect x="30" y="34" width="100" height="14" rx="7" fill="none" stroke={FAINT} strokeWidth="1.7" />
        <rect className="ta-fill ta-slide" x="32" y="36" width="10" height="10" rx="5"
          style={{ animationDelay: "5.6s", ["--ta-x" as string]: "62px" }} />
        {[0, 1, 2, 3].map((i) => <Node key={i} cx={42 + i * 25} cy={62} r={3} d={5.6} step={0.3 + i * 0.3} />)}
        <Check cx={142} cy={18} d={5.6} /><Label x={80} y={82}>PERCENTAGE</Label>
      </Scene>
    </>
  );
}

/* ---------------- Stories: rounds timeline ---------------- */
function StoriesScenes() {
  return (
    <>
      {[0, 1, 2].map((s) => (
        <Scene key={s} index={s} total={3}>
          <line x1="28" y1="42" x2="132" y2="42" stroke={FAINT} strokeWidth="1.7" strokeLinecap="round" />
          <Edge x1={28} y1={42} x2={132} y2={42} d={s * 2.8} step={0.2} len={104} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <Node cx={34 + i * 31} cy={42} r={6.5} d={s * 2.8} step={0.25 + i * 0.35} />
              <Label x={34 + i * 31} y={64}>{["OA", "DSA", "DESIGN", "HR"][i]}</Label>
            </g>
          ))}
          <Travel cx={34} cy={42} x={93} y={0} d={s * 2.8} step={0.25} />
          <Check cx={142} cy={18} d={s * 2.8} />
          <Label x={80} y={22}>{["ROUND BY ROUND", "WHAT WAS ASKED", "LESSONS LEARNED"][s]}</Label>
        </Scene>
      ))}
    </>
  );
}

/* ---------------- Puzzles: grid / maze / balance ---------------- */
function PuzzleScenes() {
  return (
    <>
      <Scene index={0} total={3}>
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
          <Box key={`${r}-${c}`} x={52 + c * 20} y={14 + r * 20} w={17} h={17} d={0} step={(r * 3 + c) * 0.16} rx={3} />
        )))}
        <Node cx={80} cy={42} r={4} d={0} step={1.2} />
        <Check cx={132} cy={20} d={0} /><Label x={80} y={82}>LOGIC GRID</Label>
      </Scene>
      <Scene index={1} total={3}>
        <path d="M34 62 H66 V30 H98 V54 H126" fill="none" stroke={FAINT} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".55" />
        <path className="ta-draw" d="M34 62 H66 V30 H98 V54 H126" fill="none" stroke="var(--ta-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          style={{ animationDelay: "3.0s", ["--ta-len" as string]: 150 }} />
        <Node cx={34} cy={62} r={4.5} d={2.8} step={0} />
        <Check cx={138} cy={44} d={2.8} /><Label x={80} y={82}>FIND THE PATH</Label>
      </Scene>
      <Scene index={2} total={3}>
        <line x1="80" y1="20" x2="80" y2="58" stroke={GREY} strokeWidth="2" strokeLinecap="round" />
        <g className="ta-fade" style={{ animationDelay: "5.6s" }}>
          <line x1="42" y1="28" x2="118" y2="28" stroke="var(--ta-accent)" strokeWidth="2" strokeLinecap="round" />
          <path d="M42 28 l-9 14 h18 Z M118 28 l-9 14 h18 Z" fill="none" stroke={GREY} strokeWidth="1.7" strokeLinejoin="round" />
        </g>
        <Node cx={42} cy={38} r={3.4} d={5.6} step={0.5} />
        <Node cx={118} cy={38} r={3.4} d={5.6} step={0.9} />
        <line x1="62" y1="62" x2="98" y2="62" stroke={FAINT} strokeWidth="2" strokeLinecap="round" />
        <Check cx={138} cy={16} d={5.6} /><Label x={80} y={80}>BALANCE PUZZLE</Label>
      </Scene>
    </>
  );
}

/* ---------------- OOP: inheritance / dispatch / encapsulation ---------------- */
function OopScenes() {
  const cls = (d: number, x: number, y: number, step: number) => (
    <>
      <Box x={x} y={y} w={44} h={30} d={d} step={step} />
      <rect className="ta-fill" x={x} y={y} width="44" height="9" rx="4" style={{ animationDelay: `${d + step}s` }} />
      <Line x={x + 7} y={y + 15} w={24} d={d} step={step + 0.2} />
      <Line x={x + 7} y={y + 22} w={17} d={d} step={step + 0.35} />
    </>
  );
  return (
    <>
      <Scene index={0} total={3}>
        {cls(0, 58, 8, 0)}
        <Edge x1={72} y1={38} x2={48} y2={50} d={0} step={0.55} len={27} />
        <Edge x1={88} y1={38} x2={112} y2={50} d={0} step={0.8} len={27} />
        {cls(0, 26, 50, 0.8)}
        {cls(0, 90, 50, 1.05)}
        <Check cx={142} cy={16} d={0} />
      </Scene>
      <Scene index={1} total={3}>
        <circle className="ta-stroke" cx="38" cy="42" r="13" fill="none" strokeWidth="1.8" style={{ animationDelay: "2.8s" }} />
        <Node cx={38} cy={42} r={4} d={2.8} step={0} />
        {[22, 42, 62].map((y, i) => (
          <g key={y}>
            <Edge x1={51} y1={42} x2={102} y2={y} d={2.8} step={0.3 + i * 0.35} len={55} />
            <Box x={104} y={y - 8} w={36} h={16} d={2.8} step={0.6 + i * 0.35} rx={8} />
          </g>
        ))}
        <Check cx={146} cy={10} d={2.8} /><Label x={76} y={82}>POLYMORPHISM</Label>
      </Scene>
      <Scene index={2} total={3}>
        {cls(5.6, 34, 24, 0)}
        <Edge x1={78} y1={39} x2={102} y2={39} d={5.6} step={0.6} len={24} />
        <circle className="ta-stroke" cx="118" cy="39" r="15" fill="none" strokeWidth="1.8" style={{ animationDelay: "6.5s" }} />
        <path className="ta-draw" d="M111 39 l5 5 l9 -10" fill="none" stroke="var(--ta-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          style={{ animationDelay: "6.9s", ["--ta-len" as string]: 22 }} />
        <Check cx={144} cy={14} d={5.6} /><Label x={80} y={76}>ENCAPSULATION</Label>
      </Scene>
    </>
  );
}

/* ---------------- Roadmap: milestones / path / summit ---------------- */
function RoadmapScenes() {
  const stops: [number, number][] = [[30, 62], [58, 40], [88, 54], [118, 28]];
  return (
    <>
      {[0, 1, 2].map((s) => (
        <Scene key={s} index={s} total={3}>
          <path d="M30 62 C48 44 70 66 88 54 C102 45 108 36 118 28" fill="none" stroke={FAINT} strokeWidth="1.7" strokeDasharray="3 4" strokeLinecap="round" />
          <path className="ta-draw" d="M30 62 C48 44 70 66 88 54 C102 45 108 36 118 28" fill="none" stroke="var(--ta-accent)" strokeWidth="2.2" strokeLinecap="round"
            style={{ animationDelay: `${s * 2.8 + 0.2}s`, ["--ta-len" as string]: 120 }} />
          {stops.map(([cx, cy], i) => <Node key={i} cx={cx} cy={cy} r={i === 3 ? 7 : 5.5} d={s * 2.8} step={0.25 + i * 0.4} />)}
          <Travel cx={30} cy={62} x={88} y={-34} d={s * 2.8} step={0.25} />
          <Check cx={140} cy={18} d={s * 2.8} />
          <Label x={74} y={82}>{["MILESTONE BY MILESTONE", "CLEAR NEXT STEP", "ZERO TO JOB-READY"][s]}</Label>
        </Scene>
      ))}
    </>
  );
}

/* ---------------- Sheet: checklist / progress / revision ---------------- */
function SheetScenes() {
  const rows = (d: number) => [0, 1, 2].map((r) => (
    <g key={r}>
      <Box x={44} y={18 + r * 17} w={12} h={12} d={d} step={r * 0.4} rx={3} />
      <path className="ta-draw" d={`M47 ${24 + r * 17} l2.6 2.6 l4.4 -5`} fill="none" stroke="var(--ta-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        style={{ animationDelay: `${d + 0.35 + r * 0.4}s`, ["--ta-len" as string]: 12 }} />
      <Line x={64} y={21.5 + r * 17} w={r === 1 ? 34 : 44} d={d} step={0.2 + r * 0.4} />
    </g>
  ));
  return (
    <>
      <Scene index={0} total={3}>
        {rows(0)}
        <Check cx={134} cy={20} d={0} /><Label x={80} y={82}>TICK · SOLVE · REPEAT</Label>
      </Scene>
      <Scene index={1} total={3}>
        <rect x="34" y="34" width="92" height="14" rx="7" fill="none" stroke={FAINT} strokeWidth="1.7" />
        <rect className="ta-fill ta-slide" x="36" y="36.5" width="12" height="9" rx="4.5"
          style={{ animationDelay: "2.8s", ["--ta-x" as string]: "66px" }} />
        {[0, 1, 2, 3].map((i) => <Node key={i} cx={44 + i * 24} cy={62} r={3.2} d={2.8} step={0.3 + i * 0.3} />)}
        <Check cx={140} cy={18} d={2.8} /><Label x={80} y={24}>PROGRESS TRACKING</Label>
      </Scene>
      <Scene index={2} total={3}>
        {rows(5.6)}
        <circle className="ta-stroke ta-fade" cx="118" cy="42" r="13" fill="none" strokeWidth="1.7" strokeDasharray="4 3" style={{ animationDelay: "6.6s" }} />
        <Check cx={140} cy={16} d={5.6} /><Label x={74} y={82}>REVISION QUEUE</Label>
      </Scene>
    </>
  );
}

/* ---------------- Challenge: calendar / streak / timer ---------------- */
function ChallengeScenes() {
  return (
    <>
      <Scene index={0} total={3}>
        <Box x={48} y={14} w={64} h={52} d={0} step={0} rx={7} />
        <rect className="ta-fill" x="48" y="14" width="64" height="12" rx="5" style={{ animationDelay: "0s" }} />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
          <Node key={`${r}-${c}`} cx={60 + c * 14} cy={38 + r * 11} r={r === 1 && c === 2 ? 5 : 3} d={0} step={r === 1 && c === 2 ? 1.1 : 0.3 + (r * 4 + c) * 0.07} />
        )))}
        <Check cx={132} cy={20} d={0} /><Label x={80} y={80}>ONE PROBLEM A DAY</Label>
      </Scene>
      <Scene index={1} total={3}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i}>
            <Bar x={30 + i * 15} h={14 + i * 6} d={2.8} step={i * 0.18} w={9} />
          </g>
        ))}
        <line x1="24" y1="70" x2="138" y2="70" stroke={FAINT} strokeWidth="1.6" strokeLinecap="round" />
        <Check cx={142} cy={16} d={2.8} /><Label x={80} y={82}>BUILD THE STREAK</Label>
      </Scene>
      <Scene index={2} total={3}>
        <circle className="ta-stroke" cx="80" cy="42" r="24" fill="none" strokeWidth="1.8" style={{ animationDelay: "5.6s" }} />
        <path className="ta-draw" d="M80 42 L80 26" stroke="var(--ta-accent)" strokeWidth="2.4" strokeLinecap="round"
          style={{ animationDelay: "5.9s", ["--ta-len" as string]: 16 }} />
        <path className="ta-draw" d="M80 42 L92 49" stroke="var(--ta-accent)" strokeWidth="2.4" strokeLinecap="round"
          style={{ animationDelay: "6.5s", ["--ta-len" as string]: 14 }} />
        <Node cx={80} cy={42} r={3.2} d={5.6} step={0.2} />
        <Check cx={124} cy={18} d={5.6} /><Label x={80} y={80}>FOCUSED PRACTICE</Label>
      </Scene>
    </>
  );
}

/* ---------------- Code: editor / run / output ---------------- */
function CodeScenes() {
  const editor = (d: number) => (
    <>
      <Box x={40} y={12} w={80} h={54} d={d} step={0} rx={7} />
      <line x1="40" y1="25" x2="120" y2="25" stroke={FAINT} strokeWidth="1.6" />
      {[0, 1, 2].map((i) => <Node key={i} cx={48 + i * 10} cy={18.5} r={2.4} d={d} step={i * 0.18} />)}
    </>
  );
  return (
    <>
      <Scene index={0} total={3}>
        {editor(0)}
        <Line x={52} y={34} w={40} d={0} step={0.5} />
        <Line x={60} y={44} w={30} d={0} step={0.85} />
        <Line x={52} y={54} w={24} d={0} step={1.2} />
        <Check cx={136} cy={20} d={0} /><Label x={80} y={80}>WRITE CODE</Label>
      </Scene>
      <Scene index={1} total={3}>
        {editor(2.8)}
        <path className="ta-fade" d="M74 34 l16 9 l-16 9 Z" fill="var(--ta-accent)" style={{ animationDelay: "3.4s" }} />
        <Check cx={136} cy={20} d={2.8} /><Label x={80} y={80}>RUN IT</Label>
      </Scene>
      <Scene index={2} total={3}>
        <Box x={36} y={22} w={88} h={36} d={5.6} step={0} rx={6} />
        <Line x={48} y={33} w={44} d={5.6} step={0.4} />
        <Line x={48} y={44} w={28} d={5.6} step={0.8} />
        <Check cx={136} cy={22} d={5.6} /><Label x={80} y={74}>SEE THE OUTPUT</Label>
      </Scene>
    </>
  );
}


/* ---------------- Exact-topic scenes (one topic, one diagram) ---------------- */
function Cells({ n = 6, y = 34, label }: { n?: number; y?: number; label: string }) {
  return (<>
    {Array.from({ length: n }).map((_, i) => (
      <g key={i}><Box x={26 + i * 18} y={y} w={15} h={18} d={0} step={i * 0.18} rx={3} />
      <Node cx={33.5 + i * 18} cy={y + 9} r={2.6} d={0} step={0.1 + i * 0.18} /></g>
    ))}
    <Check cx={142} cy={16} d={0} /><Label x={80} y={76}>{label}</Label>
  </>);
}
function TreeDiagram({ label, heap = false }: { label: string; heap?: boolean }) {
  const nodes: [number, number][] = [[80, 16], [52, 38], [108, 38], [36, 62], [68, 62], [92, 62], [124, 62]];
  const edges: [number, number][] = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
  return (<>
    {edges.map(([a,b],i)=><Edge key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} d={0} step={0.15+i*0.18} len={34} />)}
    {nodes.map(([cx,cy],i)=><Node key={i} cx={cx} cy={cy} r={heap&&i===0?9:6.5} d={0} step={i*0.18} />)}
    <Travel cx={80} cy={16} x={-28} y={22} d={0} />
    <Check cx={144} cy={14} d={0} /><Label x={80} y={84}>{label}</Label>
  </>);
}
function ExactScenes({ kind }: { kind: TopicKind }) {
  switch (kind) {
    case "arrays": return (<><Cells label="ARRAY · INDEX" /><path className="ta-fade" d="M62 24 v8 M57 28 l5 5 l5-5" stroke="var(--ta-accent)" strokeWidth="1.8" fill="none" strokeLinecap="round" style={{animationDelay:"0.7s"}} /></>);
    case "strings": return (<>
      {"AMNA".split("").map((ch,i)=>(<g key={i}><Box x={38+i*22} y={30} w={18} h={22} d={0} step={i===0||i===3?0.2:0.7} rx={4} />
      <text x={47+i*22} y={45} textAnchor="middle" fontSize="11" fill="#c4b5fd" fontFamily="inherit">{ch}</text></g>))}
      <Edge x1={47} y1={62} x2={113} y2={62} d={0} step={0.9} len={66} />
      <Check cx={140} cy={18} d={0} /><Label x={80} y={80}>STRING · CHARACTERS</Label></>);
    case "linked-list": return (<>
      {[0,1,2].map(i=>(<g key={i}><Box x={18+i*42} y={32} w={30} h={20} d={0} step={i*0.35} rx={4} />
      <line x1={38+i*42} y1={32} x2={38+i*42} y2={52} stroke={FAINT} strokeWidth="1.5" />
      <Node cx={28+i*42} cy={42} r={3.4} d={0} step={0.15+i*0.35} />
      {i<2 && <><Edge x1={48+i*42} y1={42} x2={60+i*42} y2={42} d={0} step={0.45+i*0.35} len={12} />
      <path d={`M${56+i*42} 38 l6 4 l-6 4`} fill="none" stroke="var(--ta-accent)" strokeWidth="1.8" strokeLinecap="round" /></>}</g>))}
      <text x={140} y={46} textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily="inherit">null</text>
      <Travel cx={28} cy={42} x={84} y={0} d={0} />
      <Check cx={144} cy={14} d={0} /><Label x={76} y={74}>NODE → NEXT → NULL</Label></>);
    case "stack-queue": return (<>
      {[0,1,2].map(i=><rect key={i} className="ta-fill" x="34" y={56-i*15} width="34" height="12" rx="3" style={{animationDelay:`${i*0.35}s`}} />)}
      <path className="ta-fade" d="M51 8 v10 M46 14 l5 6 l5-6" stroke="var(--ta-accent)" strokeWidth="1.8" fill="none" strokeLinecap="round" style={{animationDelay:"1.1s"}} />
      <Label x={51} y={82}>STACK · LIFO</Label>
      {[0,1,2].map(i=><rect key={i} className="ta-fill" x={92+i*17} y="42" width="14" height="14" rx="3" style={{animationDelay:`${0.3+i*0.3}s`}} />)}
      <Edge x1={84} y1={49} x2={92} y2={49} d={0} step={0.2} len={8} />
      <Travel cx={92} cy={49} x={44} y={0} d={0} step={0.8} />
      <Label x={117} y={82}>QUEUE · FIFO</Label>
      <Check cx={148} cy={12} d={0} /></>);
    case "trees": return <TreeDiagram label="TREE TRAVERSAL" />;
    case "heap": return <TreeDiagram label="HEAP · ROOT IS MIN/MAX" heap />;
    case "graph": return (<>
      <Edge x1={42} y1={42} x2={72} y2={20} d={0} step={0.1} len={37} /><Edge x1={72} y1={20} x2={106} y2={38} d={0} step={0.5} len={38} />
      <Edge x1={106} y1={38} x2={124} y2={62} d={0} step={0.9} len={30} /><Edge x1={42} y1={42} x2={70} y2={64} d={0} step={0.3} len={35} />
      <Edge x1={70} y1={64} x2={124} y2={62} d={0} step={1.1} len={54} />
      {[[42,42],[72,20],[70,64],[106,38],[124,62]].map(([cx,cy],i)=><Node key={i} cx={cx} cy={cy} d={0} step={i*0.3} />)}
      <Travel cx={42} cy={42} x={82} y={20} d={0} />
      <Check cx={142} cy={16} d={0} /><Label x={80} y={84}>GRAPH · NODES + EDGES</Label></>);
    case "dp": return (<>
      {[0,1,2].map(r=>[0,1,2,3].map(c=>(
        <rect key={`${r}-${c}`} className="ta-fill" x={44+c*19} y={14+r*17} width="16" height="14" rx="3"
          style={{animationDelay:`${(r*4+c)*0.14}s`,opacity:0.35+((r*4+c)%4)*0.18}} />)))}
      <Edge x1={52} y1={38} x2={71} y2={55} d={0} step={0.9} len={26} />
      <Check cx={138} cy={18} d={0} /><Label x={80} y={80}>DP TABLE · REUSE ANSWERS</Label></>);
    case "sorting": return (<>
      {[18,30,42,54].map((h,i)=><Bar key={i} x={44+i*20} h={h} d={0} step={i*0.25} w={13} />)}
      <line x1="36" y1="70" x2="128" y2="70" stroke={FAINT} strokeWidth="1.6" strokeLinecap="round" />
      <Check cx={140} cy={16} d={0} /><Label x={80} y={82}>SORTING BARS</Label></>);
    case "binary-search": return (<>
      <Cells n={7} label="BINARY SEARCH · HALVE" />
      <rect className="ta-fade" x="74" y="28" width="21" height="30" rx="5" fill="none" stroke="var(--ta-accent)" strokeWidth="2" style={{animationDelay:"0.8s"}} />
      <path d="M84 18 v8 M79 22 l5 5 l5-5" stroke="var(--ta-accent)" strokeWidth="1.8" fill="none" strokeLinecap="round" /></>);
    case "trie": return (<>
      <Edge x1={80} y1={16} x2={56} y2={38} d={0} step={0.2} len={32} /><Edge x1={80} y1={16} x2={104} y2={38} d={0} step={0.4} len={32} />
      <Edge x1={56} y1={38} x2={56} y2={62} d={0} step={0.7} len={24} /><Edge x1={104} y1={38} x2={104} y2={62} d={0} step={0.9} len={24} />
      {[[80,16,"•"],[56,38,"c"],[104,38,"d"],[56,62,"a"],[104,62,"o"]].map(([cx,cy,ch],i)=>(
        <g key={i}><Node cx={cx as number} cy={cy as number} r={8} d={0} step={i*0.25} />
        <text x={cx as number} y={(cy as number)+3} textAnchor="middle" fontSize="8" fill="#fff" fontFamily="inherit">{ch}</text></g>))}
      <Check cx={140} cy={16} d={0} /><Label x={80} y={84}>TRIE · PREFIX TREE</Label></>);
    case "backtracking": return (<>
      <Edge x1={80} y1={14} x2={50} y2={38} d={0} step={0.2} len={38} /><Edge x1={80} y1={14} x2={110} y2={38} d={0} step={0.4} len={38} />
      <Edge x1={50} y1={38} x2={38} y2={62} d={0} step={0.7} len={27} /><Edge x1={50} y1={38} x2={66} y2={62} d={0} step={0.9} len={29} />
      {[[80,14],[50,38],[110,38],[38,62],[66,62]].map(([cx,cy],i)=><Node key={i} cx={cx} cy={cy} r={6} d={0} step={i*0.25} />)}
      <path d="M104 56 l12 12 M116 56 l-12 12" stroke="#f87171" strokeWidth="2.2" strokeLinecap="round" />
      <Check cx={140} cy={16} d={0} /><Label x={74} y={84}>CHOOSE · EXPLORE · UNDO</Label></>);
    case "greedy": return (<>
      {[26,20,14].map((r,i)=>(<g key={i}><circle className="ta-stroke" cx={44+i*38} cy={42} r={r/1.6} fill="none" strokeWidth="2" style={{animationDelay:`${i*0.4}s`}} />
      <Node cx={44+i*38} cy={42} r={3.4} d={0} step={0.2+i*0.4} /></g>))}
      <Check cx={142} cy={16} d={0} /><Label x={80} y={80}>GREEDY · BEST LOCAL CHOICE</Label></>);
    case "hashing": return (<>
      <Box x={16} y={32} w={34} h={20} d={0} step={0} rx={5} /><Line x={23} y={40} w={20} d={0} step={0.15} />
      <Edge x1={50} y1={42} x2={84} y2={42} d={0} step={0.45} len={34} />
      {[0,1,2].map(i=><Box key={i} x={88} y={16+i*20} w={44} h={16} d={0} step={0.7+i*0.25} rx={4} />)}
      <Node cx={110} cy={44} r={4} d={0} step={1.1} />
      <Check cx={146} cy={10} d={0} /><Label x={76} y={82}>KEY → BUCKET · O(1)</Label></>);
    case "recursion": return (<>
      {[0,1,2].map(i=><Box key={i} x={34+i*14} y={14+i*11} w={92-i*28} h={56-i*16} d={0} step={i*0.4} rx={7} />)}
      <Node cx={80} cy={42} r={5} d={0} step={1.2} />
      <Check cx={140} cy={16} d={0} /><Label x={80} y={82}>CALL ITSELF · BASE CASE</Label></>);
    case "bit": return (<>
      {"1010".split("").map((b,i)=>(<g key={i}><Box x={34+i*24} y={30} w={19} h={24} d={0} step={i*0.3} rx={4} />
      <text x={43.5+i*24} y={47} textAnchor="middle" fontSize="12" fill="#c4b5fd" fontFamily="inherit">{b}</text></g>))}
      <Check cx={140} cy={18} d={0} /><Label x={80} y={76}>BITS · AND OR XOR SHIFT</Label></>);
    case "matrix": return (<>
      {[0,1,2].map(r=>[0,1,2,3].map(c=>(
        <rect key={`${r}-${c}`} className="ta-fill" x={48+c*17} y={14+r*17} width="14" height="14" rx="3"
          style={{animationDelay:`${(r===1||c===2)?0.3+(r+c)*0.15:0.9}s`,opacity:r===1||c===2?1:0.4}} />)))}
      <Check cx={138} cy={18} d={0} /><Label x={80} y={80}>MATRIX · ROWS × COLUMNS</Label></>);
    case "two-pointers": return (<>
      <Cells label="TWO POINTERS · MOVE INWARD" />
      <path className="ta-slide" d="M33 24 h18 M46 19 l6 5 l-6 5" stroke="var(--ta-accent)" strokeWidth="2" fill="none" strokeLinecap="round" style={{animationDelay:"0.4s",["--ta-x" as string]:"18px"}} />
      <path className="ta-slide" d="M127 24 h-18 M114 19 l-6 5 l6 5" stroke="var(--ta-accent)" strokeWidth="2" fill="none" strokeLinecap="round" style={{animationDelay:"0.4s",["--ta-x" as string]:"-18px"}} /></>);
    case "sliding-window": return (<>
      <Cells label="SLIDING WINDOW" />
      <rect className="ta-slide" x="23" y="28" width="56" height="30" rx="7" fill="none" stroke="var(--ta-accent)" strokeWidth="2" strokeDasharray="4 3"
        style={{animationDelay:"0.3s",["--ta-x" as string]:"54px"}} /></>);
    case "intervals": return (<>
      {[[28,72,20],[52,104,38],[88,132,56]].map(([x1,x2,y],i)=>(
        <rect key={i} className="ta-fill" x={x1} y={y} width={x2-x1} height="11" rx="5.5" style={{animationDelay:`${i*0.4}s`,opacity:0.55+i*0.2}} />))}
      <Check cx={142} cy={14} d={0} /><Label x={80} y={82}>INTERVALS · MERGE OVERLAPS</Label></>);
    case "prefix-sum": return (<>
      {[16,28,40,52].map((h,i)=><Bar key={i} x={42+i*20} h={h} d={0} step={i*0.3} w={13} />)}
      <line x1="34" y1="70" x2="126" y2="70" stroke={FAINT} strokeWidth="1.6" strokeLinecap="round" />
      <Check cx={140} cy={16} d={0} /><Label x={80} y={82}>PREFIX SUM · RUNNING TOTAL</Label></>);
    case "union-find": return (<>
      {[[44,30],[44,58],[116,30],[116,58]].map(([cx,cy],i)=><Node key={i} cx={cx} cy={cy} r={7} d={0} step={i*0.25} />)}
      <Edge x1={44} y1={30} x2={44} y2={58} d={0} step={0.4} len={28} />
      <Edge x1={116} y1={30} x2={116} y2={58} d={0} step={0.7} len={28} />
      <Edge x1={51} y1={44} x2={109} y2={44} d={0} step={1.05} len={58} />
      <Check cx={142} cy={14} d={0} /><Label x={80} y={82}>UNION-FIND · MERGE SETS</Label></>);
    case "security": return (<>
      <path className="ta-stroke" d="M80 12 l26 10 v20 c0 18 -11 28 -26 34 c-15 -6 -26 -16 -26 -34 v-20 Z" fill="none" strokeWidth="2" style={{animationDelay:"0s"}} />
      <rect className="ta-fill" x="68" y="40" width="24" height="18" rx="4" style={{animationDelay:"0.7s"}} />
      <path className="ta-draw" d="M72 40 v-6 a8 8 0 0 1 16 0 v6" fill="none" stroke="var(--ta-accent)" strokeWidth="2.4" strokeLinecap="round"
        style={{animationDelay:"0.9s",["--ta-len" as string]:34}} />
      <Node cx={80} cy={49} r={3.4} d={0} step={1.1} />
      <Check cx={134} cy={18} d={0} /><Label x={80} y={86}>AUTH · TOKENS · HASHING</Label></>);
    default: return null;
  }
}

export function TopicAnimation({ kind, className = "h-20" }: { kind: TopicKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 88"
      className={`${className} w-full`}
      role="img"
      aria-hidden
      focusable="false"
      style={{ ["--ta-accent" as string]: ACCENT[kind] }}
    >
      {kind === "dsa" && <DsaScenes />}
      {(kind === "dbms" || kind === "sql") && <DbScenes />}
      {kind === "os" && <OsScenes />}
      {kind === "cn" && <CnScenes />}
      {kind === "webdev" && <WebScenes />}
      {kind === "ai" && <AiScenes />}
      {kind === "system-design" && <DesignScenes />}
      {kind === "aptitude" && <AptitudeScenes />}
      {kind === "stories" && <StoriesScenes />}
      {kind === "puzzles" && <PuzzleScenes />}
      {kind === "oop" && <OopScenes />}
      {kind === "roadmap" && <RoadmapScenes />}
      {kind === "sheet" && <SheetScenes />}
      {kind === "challenge" && <ChallengeScenes />}
      {kind === "code" && <CodeScenes />}
      <ExactScenes kind={kind} />
    </svg>
  );
}
