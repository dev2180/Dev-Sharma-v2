/**
 * Per-project banner drawings. Plain SVG + CSS so eight cards cost nothing,
 * unlike a canvas each. Motion speeds up when the card is hovered.
 */
const O = "var(--primary)";
const C = "var(--cyan)";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function art(slug: string) {
  switch (slug) {
    case "d-rag": {
      const nodes = [[70, 42], [120, 100], [160, 55], [240, 70], [285, 28], [320, 98]];
      return (
        <>
          {[[0, 2], [1, 2], [2, 3], [3, 4], [3, 5]].map(([a, b]) => (
            <line key={`${a}${b}`} className="art-flow" stroke={C} strokeOpacity=".55"
              x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} className="art-pulse" style={{ animationDelay: `${i * 0.3}s` }}
              cx={x} cy={y} r={i === 3 ? 9 : 5} fill="var(--bg)" stroke={i === 3 ? O : C} strokeWidth="1.5" />
          ))}
        </>
      );
    }
    case "cover-letter-ai":
      return (
        <>
          <rect x="125" y="36" width="150" height="92" fill="var(--bg)" stroke={C} strokeOpacity=".6" />
          {[56, 70, 84, 98].map((y, i) => (
            <line key={y} className="art-flow" stroke={i === 0 ? O : C} strokeOpacity=".8" strokeWidth="3"
              x1="142" y1={y} x2={i === 3 ? 205 : 258} y2={y} />
          ))}
          <circle className="art-pulse" cx="250" cy="112" r="8" fill={O} />
        </>
      );
    case "eye-break":
      return (
        <>
          {[58, 44].map((r, i) => (
            <ellipse key={r} className="art-spin" style={{ animationDuration: `${14 - i * 5}s` }}
              cx="200" cy="65" rx={r * 1.9} ry={r * 0.42} fill="none" stroke={O}
              strokeOpacity={0.35 + i * 0.35} strokeDasharray="40 12" />
          ))}
          <circle cx="200" cy="65" r="27" fill="#000" stroke={O} strokeWidth="2" />
          <circle className="art-pulse" cx="200" cy="65" r="34" fill="none" stroke={O} strokeOpacity=".35" />
        </>
      );
    case "daily-research-paper":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} className="art-sheet" style={{ transitionDelay: `${i * 40}ms` }} data-i={i}>
              <rect x={130 + i * 26} y={24 + i * 8} width="90" height="88" fill="var(--bg)" stroke={i === 2 ? O : C} strokeOpacity={i === 2 ? 0.9 : 0.4} />
              {[0, 1, 2, 3, 4].map((l) => (
                <rect key={l} x={140 + i * 26} y={38 + i * 8 + l * 12} width={l === 0 ? 46 : 68 - (l % 2) * 16} height="3"
                  fill={l === 0 && i === 2 ? O : "var(--text-mute)"} />
              ))}
            </g>
          ))}
        </>
      );
    case "edit-war-detective":
      return (
        <>
          {range(34).map((i) => (
            <rect key={i} className="art-bar" style={{ animationDelay: `${i * 0.05}s` }}
              x={36 + i * 7} y={65 - (12 + ((i * 37) % 70)) / 2} width="3" height={12 + ((i * 37) % 70)} fill={C} fillOpacity=".4" />
          ))}
          <path d="M283 65h22" stroke={O} strokeWidth="1.5" />
          <path d="M300 59l7 6-7 6" fill="none" stroke={O} strokeWidth="1.5" />
          <rect className="art-pulse" x="320" y="55" width="20" height="20" fill={O} />
        </>
      );
    case "vedic-mcp":
      return (
        <>
          <path d="M145 10h110v110H145z M145 10l110 110 M255 10L145 120 M200 10l55 55-55 55-55-55z"
            fill="none" stroke={O} strokeOpacity=".45" />
          <g className="art-spin" style={{ animationDuration: "18s" }}>
            <circle cx="200" cy="65" r="44" fill="none" stroke={C} strokeOpacity=".3" strokeDasharray="2 6" />
            <circle cx="244" cy="65" r="5" fill={C} />
            <circle cx="178" cy="27" r="3.5" fill={O} />
          </g>
        </>
      );
    case "roomscan-pro":
      return (
        <>
          <path className="art-draw" pathLength="1" fill="none" stroke={C} strokeWidth="1.4"
            d="M130 95L200 118L282 88L212 70L130 95V40L200 58V118M200 58L282 34V88M130 40L212 18L282 34M212 18V70" />
          <line className="art-scan" x1="120" x2="292" y1="20" y2="20" stroke={O} strokeWidth="1.5" />
        </>
      );
    default:
      return range(150).map((i) => (
        <rect key={i} className="art-static" style={{ animationDelay: `${((i * 13) % 20) / 10}s` }}
          x={110 + (i % 15) * 12} y={6 + Math.floor(i / 15) * 12} width="10" height="10"
          fill={[O, C, "var(--green)", "var(--text-mute)"][(i * 7 + Math.floor(i / 9)) % 4]} />
      ));
  }
}

export function ProjectArt({ slug, height = 150 }: { slug: string; height?: number }) {
  return (
    <svg className="project-art" viewBox="0 0 400 130" preserveAspectRatio={height > 150 ? "xMidYMid meet" : "xMidYMid slice"}
      width="100%" height={height} aria-hidden="true" focusable="false">
      {art(slug)}
    </svg>
  );
}
