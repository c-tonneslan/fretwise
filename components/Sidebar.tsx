"use client";

import { NOTES } from "@/lib/notes";
import { PATTERNS, QUICK_CHORDS, RELATED, patternTypeLabel } from "@/lib/theory";

interface Props {
  rootName: string;
  rootIdx: number;
  patternKey: string;
  onChordClick: (arpKey: string) => void;
  onPlayPattern: () => void;
  onPlayChord: () => void;
  onClearManual: () => void;
  hasManual: boolean;
}

const LEGEND: { className: string; label: string }[] = [
  { className: "bg-[var(--gold)]", label: "Root" },
  { className: "bg-transparent border-[1.5px] border-[var(--blue)]", label: "Scale note" },
  { className: "bg-transparent border-[1.5px] border-[var(--teal)]", label: "Arpeggio note" },
  { className: "bg-transparent border-[1.5px] border-[var(--amber)]", label: "Bebop passing tone" },
  { className: "bg-transparent border-[1.5px] border-[var(--coral)]", label: "Interval" },
  { className: "bg-[var(--green)]", label: "Manual (Draw)" },
];

export default function Sidebar({
  rootName,
  rootIdx,
  patternKey,
  onChordClick,
  onPlayPattern,
  onPlayChord,
  onClearManual,
  hasManual,
}: Props) {
  const pattern = PATTERNS[patternKey];
  const noteNames = pattern.intervals.map((i) => NOTES[(rootIdx + i) % 12]);
  const chords = QUICK_CHORDS[patternKey];
  const related = RELATED[patternKey] ?? "Explore this pattern across positions and keys.";
  const isChordLike = pattern.type === "arp" || pattern.type === "interval";

  return (
    <aside
      className="border-l p-5 overflow-y-auto flex flex-col gap-5"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <Section title="Pattern">
        <div className="rounded-lg p-3" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          <div className="text-[var(--gold)] font-bold" style={{ fontSize: "0.95rem" }}>
            {rootName} {pattern.name}
          </div>
          <div
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded mt-1 mb-2"
            style={{
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              background: "var(--surface3)",
              border: "1px solid var(--border)",
              color: "var(--text3)",
            }}
          >
            {patternTypeLabel(pattern.type)}
          </div>
          <div className="font-mono text-[var(--text2)] break-all" style={{ fontSize: "0.72rem", lineHeight: 1.8 }}>
            {noteNames.join("  ·  ")}
          </div>
          <div className="font-mono text-[var(--text3)] mt-1" style={{ fontSize: "0.68rem", lineHeight: 1.7 }}>
            {pattern.degrees.join("  ·  ")}
          </div>
          <div className="text-[var(--text3)] mt-2" style={{ fontSize: "0.72rem", lineHeight: 1.6 }}>
            {pattern.desc}
          </div>

          <div className="flex gap-2 mt-3">
            <button
              type="button"
              onClick={onPlayPattern}
              className="flex-1 rounded-md py-1.5 text-[0.7rem] font-semibold tracking-wider transition-all"
              style={{
                background: "var(--gold)",
                color: "var(--bg)",
                border: "1px solid var(--gold2)",
              }}
            >
              ▶ PLAY ASCENDING
            </button>
            {isChordLike && (
              <button
                type="button"
                onClick={onPlayChord}
                className="flex-1 rounded-md py-1.5 text-[0.7rem] font-semibold tracking-wider transition-all"
                style={{
                  background: "var(--surface3)",
                  color: "var(--text)",
                  border: "1px solid var(--border2)",
                }}
              >
                ♪ STRUM
              </button>
            )}
          </div>
        </div>
      </Section>

      {chords && (
        <Section title="Quick Chords">
          <div className="grid grid-cols-2 gap-1.5">
            {chords.map(([label, arpKey]) => (
              <button
                key={label}
                type="button"
                onClick={() => onChordClick(arpKey)}
                className="text-left font-mono rounded-md px-2 py-1.5 transition-all hover:border-[var(--purple)] hover:text-[var(--purple)]"
                style={{
                  fontSize: "0.68rem",
                  background: "var(--surface3)",
                  border: "1px solid var(--border)",
                  color: "var(--text2)",
                }}
                title={`Show ${label}`}
              >
                {label}
              </button>
            ))}
          </div>
        </Section>
      )}

      <Section title="Related Concepts">
        <div
          className="rounded-lg p-3 text-[var(--text3)]"
          style={{ background: "var(--surface2)", border: "1px solid var(--border)", fontSize: "0.72rem", lineHeight: 1.6 }}
        >
          {related}
        </div>
      </Section>

      <Section title="Legend">
        <div className="flex flex-col gap-2">
          {LEGEND.map(({ className, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className={`block rounded-full ${className}`} style={{ width: 14, height: 14 }} />
              <span className="text-[var(--text2)]" style={{ fontSize: "0.72rem" }}>{label}</span>
            </div>
          ))}
        </div>
      </Section>

      {hasManual && (
        <button
          type="button"
          onClick={onClearManual}
          className="rounded-md py-2 transition-all hover:border-[var(--coral)] hover:text-[var(--coral)]"
          style={{
            background: "var(--surface3)",
            border: "1px solid var(--border)",
            color: "var(--text3)",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
        >
          Clear Manual Notes
        </button>
      )}
    </aside>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h3
        className="pb-2"
        style={{
          fontSize: "0.62rem",
          fontWeight: 700,
          color: "var(--text3)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}
