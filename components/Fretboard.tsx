"use client";

import { useMemo } from "react";
import { NOTES, getDegreeLabel, isInPattern } from "@/lib/notes";
import { PATTERNS } from "@/lib/theory";
import type { Tuning } from "@/lib/tunings";

export type LabelMode = "note" | "interval" | "degree" | "none";
export type DisplayMode = "view" | "draw";

interface Props {
  tuning: Tuning;
  rootIdx: number;
  patternKey: string;
  labelMode: LabelMode;
  displayMode: DisplayMode;
  fretStart: number;
  fretEnd: number;
  manualNotes: Set<string>;
  flashKey: string | null;
  onCellClick: (stringIdx: number, fret: number, midi: number) => void;
}

const MARKER_FRETS = new Set([3, 5, 7, 9, 15, 17, 19, 21]);
const DOUBLE_FRETS = new Set([12, 24]);

export default function Fretboard({
  tuning,
  rootIdx,
  patternKey,
  labelMode,
  displayMode,
  fretStart,
  fretEnd,
  manualNotes,
  flashKey,
  onCellClick,
}: Props) {
  const pattern = PATTERNS[patternKey];
  const isBass = tuning.instrument === "bass";
  const stringHeight = isBass ? "var(--fret-h-bass)" : "var(--fret-h-guitar)";

  const frets = useMemo(() => {
    const arr: number[] = [];
    for (let f = fretStart; f <= fretEnd; f++) arr.push(f);
    return arr;
  }, [fretStart, fretEnd]);

  // Marker row: middle string for odd count, slightly above center for even
  const markerRow = Math.floor(tuning.strings.length / 2) - (tuning.strings.length % 2 === 0 ? 1 : 0);

  return (
    <div className="inline-flex flex-col">
      {/* Fret numbers */}
      <div className="flex select-none" style={{ marginLeft: "var(--nut-w)", marginBottom: 8 }}>
        {frets.map((f) => (
          <div
            key={f}
            className="text-center font-mono text-[var(--text3)]"
            style={{ width: "var(--fret-w)", fontSize: "0.65rem", letterSpacing: "0.05em" }}
          >
            {f === 0 ? "nut" : f}
          </div>
        ))}
      </div>

      <div className="flex flex-col rounded-md overflow-hidden" style={{ border: "1px solid var(--border2)", background: "#16130f" }}>
        {tuning.strings.map((sName, si) => {
          const openMidi = tuning.midi[si];
          return (
            <div
              key={si}
              className="flex items-center relative"
              style={{
                borderBottom: si < tuning.strings.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              {/* Open string label / nut */}
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: "var(--nut-w)",
                  minWidth: "var(--nut-w)",
                  height: stringHeight,
                  background: "var(--surface)",
                  borderRight: "3px solid #8a7a60",
                }}
              >
                <span className="font-mono text-[var(--text3)]" style={{ fontSize: "0.6rem" }}>
                  {sName}
                </span>
              </div>

              {frets.map((f) => {
                const midi = openMidi + f;
                const ni = midi % 12;
                const inPat = isInPattern(ni, rootIdx, pattern.intervals);
                const isRoot = ni === rootIdx;
                const manualKey = `${si}-${f}`;
                const isManual = manualNotes.has(manualKey);
                const showDot = inPat || isManual;
                const isMarker = MARKER_FRETS.has(f) && si === markerRow;
                const isDouble = DOUBLE_FRETS.has(f);

                let dotClass = "";
                if (isManual) {
                  dotClass = "bg-[var(--green)] text-[var(--bg)]";
                } else if (isRoot) {
                  dotClass = "bg-[var(--gold)] text-[var(--bg)] shadow-[0_0_0_2px_var(--gold2)]";
                } else if (pattern.type === "arp") {
                  dotClass = "bg-[var(--surface3)] text-[var(--teal)] border-[1.5px] border-[var(--teal)]";
                } else if (pattern.type === "bebop") {
                  dotClass = "bg-[var(--surface3)] text-[var(--amber)] border-[1.5px] border-[var(--amber)]";
                } else if (pattern.type === "interval") {
                  dotClass = "bg-[var(--surface3)] text-[var(--coral)] border-[1.5px] border-[var(--coral)]";
                } else {
                  dotClass = "bg-[var(--surface3)] text-[var(--blue)] border-[1.5px] border-[var(--blue)]";
                }

                let label = "";
                if (labelMode === "note") label = NOTES[ni];
                else if (labelMode === "interval") label = isRoot ? "1" : getDegreeLabel(ni, rootIdx, pattern.intervals, pattern.degrees);
                else if (labelMode === "degree") label = isRoot ? "R" : getDegreeLabel(ni, rootIdx, pattern.intervals, pattern.degrees);

                const dotSize = labelMode === "none"
                  ? (isBass ? 20 : 16)
                  : (isBass ? 38 : 30);

                const isFlashing = flashKey === `${si}-${f}`;

                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onCellClick(si, f, midi)}
                    className="relative flex items-center justify-center flex-shrink-0 hover:bg-[rgba(212,168,68,0.04)] transition-colors"
                    style={{
                      width: "var(--fret-w)",
                      minWidth: "var(--fret-w)",
                      height: stringHeight,
                      cursor: displayMode === "draw" ? "crosshair" : "pointer",
                      background: "transparent",
                      border: "none",
                      padding: 0,
                    }}
                    aria-label={`Fret ${f} string ${sName}, note ${NOTES[ni]}`}
                  >
                    {/* Fret line */}
                    <span
                      className="absolute top-0 bottom-0 left-0 w-px z-10"
                      style={{ background: "var(--border2)" }}
                    />
                    {/* String line through center */}
                    <span
                      className="absolute top-0 bottom-0 z-0"
                      style={{ left: "50%", width: "1.5px", background: "rgba(100,90,70,0.25)", transform: "translateX(-50%)" }}
                    />

                    {/* Position marker */}
                    {isMarker && (
                      <span
                        className="absolute z-0 pointer-events-none"
                        style={{
                          bottom: 4,
                          left: "50%",
                          transform: "translateX(-50%)",
                          display: "flex",
                          gap: isDouble ? 4 : 0,
                        }}
                      >
                        {isDouble ? (
                          <>
                            <span className="block rounded-full" style={{ width: 4, height: 4, background: "var(--border2)" }} />
                            <span className="block rounded-full" style={{ width: 4, height: 4, background: "var(--border2)" }} />
                          </>
                        ) : (
                          <span className="block rounded-full" style={{ width: 6, height: 6, background: "var(--border2)" }} />
                        )}
                      </span>
                    )}

                    {/* Note dot */}
                    {showDot && (
                      <span
                        className={`relative z-20 flex items-center justify-center rounded-full font-mono font-bold transition-all ${dotClass} ${isFlashing ? "note-pulse" : ""}`}
                        style={{
                          width: dotSize,
                          height: dotSize,
                          fontSize: isBass ? "0.7rem" : "0.62rem",
                        }}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
