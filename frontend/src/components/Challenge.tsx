import Image from "next/image";
import { getContent } from "@/lib/content";
import { icons } from "./icons";

/* ------------------------------------------------------------------ */
/* Shared SVG helpers                                                  */
/* ------------------------------------------------------------------ */

function Glyph({ name, x, y, size, color }: { name: string; x: number; y: number; size: number; color: string }) {
  return (
    <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

const ink = "#1d1530";

/* ------------------------------------------------------------------ */
/* Iceberg — "The Visibility Gap"                                      */
/* Drawn on a 1290×850 grid to mirror the reference proportions.       */
/* ------------------------------------------------------------------ */

// faceted tip above the waterline: [points, fill]
const tipFacets: [string, string][] = [
  ["335,265 380,200 450,190 470,265", "#bfe0fa"],
  ["380,200 430,165 470,120 450,190", "#d9eefd"],
  ["470,120 540,95 520,200 450,190", "#a8d2f4"],
  ["540,95 600,10 560,180 520,200", "#e6f4fe"],
  ["600,10 560,180 610,265", "#cbe6fb"],
  ["600,10 650,70 640,200 610,265", "#8ebfec"],
  ["650,70 700,110 690,180 640,200", "#bcdcf8"],
  ["700,110 760,140 740,200 690,180", "#d6ecfd"],
  ["760,140 800,185 790,230 740,200", "#a3cdf2"],
  ["800,185 860,200 935,265 790,230", "#c8e4fb"],
  ["450,190 520,200 560,265 470,265", "#9fcaf1"],
  ["520,200 560,180 610,265 560,265", "#e9f5ff"],
  ["640,200 690,180 700,265 610,265", "#b4d8f7"],
  ["690,180 740,200 790,230 760,265 700,265", "#92c3ee"],
  ["790,230 935,265 760,265", "#dcefff"],
];

const underwater =
  "335,265 935,265 905,370 860,475 830,555 790,640 745,700 690,760 630,840 600,780 560,700 500,655 470,620 445,580 410,540 405,470 395,410 360,330";

// icon tiles: [icon, x, y, tile colour]
const tiles: [string, number, number, string][] = [
  ["sparkle", 412, 340, "#ff7a1a"], ["chat", 527, 340, "#8a2be2"], ["code", 642, 340, "#1d1530"], ["cloud", 757, 340, "#0a4bb5"], ["globe", 872, 340, "#5b1fa8"],
  ["doc", 474, 440, "#0a4bb5"], ["calendar", 582, 440, "#6d0f87"], ["video", 689, 440, "#ff7a1a"], ["folder", 797, 440, "#0a7a4b"],
  ["card", 474, 542, "#5b1fa8"], ["mail", 572, 542, "#0a4bb5"], ["box", 670, 542, "#1d1530"], ["pen", 770, 542, "#c2378f"],
  ["phone", 507, 643, "#0a4bb5"], ["bell", 600, 643, "#ff7a1a"], ["lock", 692, 643, "#6d0f87"],
  ["cart", 625, 745, "#e0533a"],
];

function Dot({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="4.5" fill={ink} />;
}

function Iceberg() {
  const lbl = { fontSize: 27, fill: ink } as const;
  const lblTop = { fontSize: 31, fontWeight: 500, fill: "#2f45d8" } as const;
  return (
    <svg
      viewBox="40 0 1250 850"
      className="h-auto w-full"
      role="img"
      aria-label="Iceberg: only approved tools are visible above the surface; hidden tools, unused licences and risky access sit below."
    >
      <defs>
        <linearGradient id="ice-under" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7d8be6" />
          <stop offset="60%" stopColor="#8f9df0" />
          <stop offset="100%" stopColor="#b3bdf8" />
        </linearGradient>
        <filter id="glow" x="-10%" y="-200%" width="120%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="tile-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2b2a80" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* tip */}
      {tipFacets.map(([pts, fill]) => (
        <polygon key={pts} points={pts} fill={fill} stroke={fill} strokeWidth="0.6" />
      ))}

      {/* underwater body + light streaks */}
      <polygon points={underwater} fill="url(#ice-under)" />
      <g fill="#fff">
        <polygon points="335,265 430,265 410,540 395,410 360,330" opacity="0.06" />
        <polygon points="450,265 520,265 470,620" opacity="0.12" />
        <polygon points="600,265 660,265 610,700" opacity="0.14" />
        <polygon points="760,265 830,265 700,560" opacity="0.1" />
        <polygon points="560,700 745,700 690,760 630,840 600,780" opacity="0.12" />
      </g>
      <polygon points="860,265 935,265 905,370 860,475 830,555" fill="#3b3a9e" opacity="0.1" />

      {/* waterline glow */}
      <ellipse cx="640" cy="266" rx="520" ry="6" fill="#fff" filter="url(#glow)" />
      <rect x="335" y="263" width="600" height="4" fill="#fff" opacity="0.9" />

      {/* glass tiles */}
      {tiles.map(([name, x, y, color]) => (
        <g key={`${name}-${x}`} filter="url(#tile-shadow)">
          <rect x={x - 31} y={y - 31} width="62" height="62" rx="11" fill="#fff" fillOpacity="0.3" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" />
          <rect x={x - 23} y={y - 23} width="46" height="46" rx="9" fill={color} />
          <Glyph name={name} x={x} y={y} size={26} color="#fff" />
        </g>
      ))}

      {/* top labels */}
      <g fill="none" stroke="#2f45d8" strokeWidth="1.4">
        <path d="M760 140 C775 112 810 104 862 104" />
        <path d="M922 362 C935 388 965 396 1022 396" />
      </g>
      <text x="875" y="105" style={lblTop}>Approved Tools</text>
      <text x="992" y="360" style={lblTop}>Hidden Tools</text>

      {/* side labels */}
      <g stroke={ink} strokeWidth="1.2" fill="none">
        <line x1="322" y1="410" x2="400" y2="410" />
        <line x1="325" y1="512" x2="405" y2="512" />
        <line x1="365" y1="616" x2="440" y2="616" />
        <path d="M395 744 C425 770 455 774 580 774" />
        <path d="M395 806 C425 778 455 774 580 774" />
        <line x1="860" y1="477" x2="935" y2="477" />
        <line x1="830" y1="556" x2="905" y2="556" />
        <line x1="755" y1="638" x2="830" y2="638" />
        <path d="M690 757 C800 757 840 752 872 724" />
        <path d="M690 757 C800 757 840 762 872 790" />
      </g>
      <Dot x={400} y={410} /><Dot x={405} y={512} /><Dot x={440} y={616} /><Dot x={580} y={774} />
      <Dot x={860} y={477} /><Dot x={830} y={556} /><Dot x={755} y={638} /><Dot x={690} y={757} />

      <g style={lbl} textAnchor="end">
        <text x="312" y="418">Duplicate Apps</text>
        <text x="315" y="520">Shared Accounts</text>
        <text x="355" y="624">Manual Processes</text>
        <text x="383" y="742">Shadow Tools</text>
        <text x="383" y="822">Data Silos</text>
      </g>
      <g style={lbl}>
        <text x="948" y="485">Inactive Users</text>
        <text x="918" y="564">Unused Licences</text>
        <text x="846" y="646">Risky Access</text>
        <text x="884" y="722">Risky Apps</text>
        <text x="884" y="802">Hidden Costs</text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default async function Challenge() {
  const { challenge } = (await getContent()).home;
  return (
    <section className="pb-8 pt-20 sm:pb-10 sm:pt-28">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl xl:text-[2.75rem]">{challenge.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">{challenge.subtitle}</p>
        </div>

        {/* stacked cards — each sticks, the next one slides over it */}
        <div className="mt-12 space-y-8">
          {challenge.blocks.map((block, i) => (
            <article
              key={block.eyebrow}
              className="grid items-center gap-10 lg:sticky overflow-hidden rounded-[28px] border border-white bg-[linear-gradient(120deg,#f7f6fb_0%,#efeafc_45%,#e8f1fd_100%)] p-7 shadow-[0_-12px_40px_-24px_rgba(29,21,48,0.35),0_20px_50px_-30px_rgba(91,31,168,0.35)] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-14 lg:py-10"
              style={{ top: `${96 + i * 24}px` }}
            >
              <div>
                <p className="text-base font-semibold tracking-[0.06em] text-brand-violet">{block.eyebrow}</p>
                <h3 className="mt-4 text-3xl font-normal leading-[1.2] text-ink/90 sm:text-[2.1rem] xl:text-[2.4rem]">{block.title}</h3>
                <ul className="mt-6 space-y-2.5">
                  {block.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] text-ink/85 sm:text-base">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[600px]">{block.visual === "iceberg" ? (
                  <Iceberg />
                ) : (
                  <Image
                    src="/images/fragmentation-problem.png"
                    alt="Diagram: End User, IT Ops and IT Procurement pass work between many disconnected tools with manual hand-offs."
                    width={1589}
                    height={990}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="h-auto w-full rounded-2xl"
                  />
                )}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
