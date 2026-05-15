"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Controls from "@/components/Controls";
import Fretboard, { type DisplayMode, type LabelMode } from "@/components/Fretboard";
import Sidebar from "@/components/Sidebar";
import { NOTES } from "@/lib/notes";
import { PATTERNS } from "@/lib/theory";
import { TUNINGS, getTuning, tuningsFor, type Instrument } from "@/lib/tunings";
import { playChord, playNote, playSequence } from "@/lib/audio";

const DEFAULTS = {
  instrument: "guitar" as Instrument,
  tuning: "standard",
  rootIdx: 2, // D
  pattern: "dorian",
  labelMode: "note" as LabelMode,
  displayMode: "view" as DisplayMode,
  fretStart: 0,
  fretEnd: 12,
};

// Pick a root MIDI in a comfortable range for playback.
// Guitar lands around C4; bass around C2.
function rootPlaybackMidi(rootIdx: number, instrument: Instrument): number {
  const base = instrument === "bass" ? 36 : 48;
  return base + ((rootIdx - (base % 12) + 12) % 12);
}

function num(v: string | null, d: number): number {
  if (v == null) return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

function readUrlState(search: URLSearchParams) {
  const tuningId = search.get("t");
  const tuning = tuningId ? TUNINGS.find((t) => t.id === tuningId) : undefined;
  const instrument: Instrument = tuning?.instrument ?? (search.get("i") === "bass" ? "bass" : DEFAULTS.instrument);
  return {
    instrument,
    tuningId: tuning?.id ?? (instrument === "bass" ? "bass-standard" : "standard"),
    rootIdx: clamp(num(search.get("r"), DEFAULTS.rootIdx), 0, 11),
    pattern: PATTERNS[search.get("p") ?? ""] ? (search.get("p") as string) : DEFAULTS.pattern,
    labelMode: (["note","interval","degree","none"].includes(search.get("l") ?? "") ? search.get("l") : DEFAULTS.labelMode) as LabelMode,
    fretStart: clamp(num(search.get("fs"), DEFAULTS.fretStart), 0, 20),
    fretEnd: clamp(num(search.get("fe"), DEFAULTS.fretEnd), 4, 24),
  };
}

// initialUrlState reads from window.location.search on first render. Wrapped in
// a function so the SSR pass returns the defaults without touching window.
function initialUrlState() {
  if (typeof window === "undefined") {
    return {
      instrument: DEFAULTS.instrument,
      tuningId: "standard",
      rootIdx: DEFAULTS.rootIdx,
      pattern: DEFAULTS.pattern,
      labelMode: DEFAULTS.labelMode,
      fretStart: DEFAULTS.fretStart,
      fretEnd: DEFAULTS.fretEnd,
    };
  }
  return readUrlState(new URLSearchParams(window.location.search));
}

export default function HomePage() {
  const initial = initialUrlState();
  const [instrument, setInstrument] = useState<Instrument>(initial.instrument);
  const [tuningId, setTuningId] = useState<string>(initial.tuningId);
  const [rootIdx, setRootIdx] = useState<number>(initial.rootIdx);
  const [patternKey, setPatternKey] = useState<string>(initial.pattern);
  const [labelMode, setLabelMode] = useState<LabelMode>(initial.labelMode);
  const [displayMode, setDisplayMode] = useState<DisplayMode>(DEFAULTS.displayMode);
  const [fretStart, setFretStart] = useState(initial.fretStart);
  const [fretEnd, setFretEnd] = useState(initial.fretEnd);
  const [manualNotes, setManualNotes] = useState<Set<string>>(new Set());
  const [flashKey, setFlashKey] = useState<string | null>(null);
  const flashTimer = useRef<number | null>(null);

  // Sync URL when state changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    params.set("i", instrument);
    params.set("t", tuningId);
    params.set("r", String(rootIdx));
    params.set("p", patternKey);
    params.set("l", labelMode);
    params.set("fs", String(fretStart));
    params.set("fe", String(fretEnd));
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  }, [instrument, tuningId, rootIdx, patternKey, labelMode, fretStart, fretEnd]);

  const tuning = useMemo(() => getTuning(tuningId), [tuningId]);

  const onInstrumentChange = useCallback((inst: Instrument) => {
    setInstrument(inst);
    setTuningId(tuningsFor(inst)[0].id);
  }, []);

  const flash = useCallback((stringIdx: number, fret: number) => {
    const key = `${stringIdx}-${fret}`;
    setFlashKey(key);
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlashKey(null), 450);
  }, []);

  const onCellClick = useCallback(
    (si: number, fret: number, midi: number) => {
      if (displayMode === "draw") {
        const key = `${si}-${fret}`;
        setManualNotes((prev) => {
          const next = new Set(prev);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          return next;
        });
      } else {
        playNote(midi);
        flash(si, fret);
      }
    },
    [displayMode, flash],
  );

  const onPlayPattern = useCallback(() => {
    const pattern = PATTERNS[patternKey];
    const baseMidi = rootPlaybackMidi(rootIdx, instrument);
    const ascending = pattern.intervals.map((iv) => baseMidi + iv);
    if (pattern.type === "scale" || pattern.type === "bebop") {
      ascending.push(baseMidi + 12);
    }
    playSequence(ascending, 140);
  }, [patternKey, rootIdx, instrument]);

  const onPlayChord = useCallback(() => {
    const pattern = PATTERNS[patternKey];
    const baseMidi = rootPlaybackMidi(rootIdx, instrument);
    playChord(pattern.intervals.map((iv) => baseMidi + iv));
  }, [patternKey, rootIdx, instrument]);

  const onChordClick = useCallback(
    (arpKey: string) => {
      setPatternKey(arpKey);
      const pattern = PATTERNS[arpKey];
      if (pattern) {
        const baseMidi = rootPlaybackMidi(rootIdx, instrument);
        playChord(pattern.intervals.map((iv) => baseMidi + iv));
      }
    },
    [rootIdx, instrument],
  );

  const onClearManual = useCallback(() => setManualNotes(new Set()), []);

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.key === " ") { e.preventDefault(); onPlayPattern(); return; }
      if (e.key === "ArrowRight" || e.key === "l") setRootIdx((r) => (r + 1) % 12);
      else if (e.key === "ArrowLeft" || e.key === "h") setRootIdx((r) => (r + 11) % 12);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPlayPattern]);

  const rootName = NOTES[rootIdx];

  return (
    <div className="grid min-h-screen" style={{ gridTemplateRows: "auto auto 1fr" }}>
      <header
        className="px-6 py-4 flex items-center justify-between"
        style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono font-bold tracking-widest text-[var(--gold)]" style={{ fontSize: "1.05rem" }}>
            fretwise
          </span>
          <span className="text-[var(--text3)] hidden sm:inline" style={{ fontSize: "0.72rem", letterSpacing: "0.05em" }}>
            {"// scales · arpeggios · audio"}
          </span>
        </div>
        <a
          href="https://github.com/c-tonneslan/fretwise"
          target="_blank"
          rel="noreferrer"
          className="text-[var(--text2)] hover:text-[var(--gold)] transition-colors"
          style={{ fontSize: "0.78rem", letterSpacing: "0.05em" }}
        >
          source
        </a>
      </header>

      <Controls
        instrument={instrument}
        tuning={tuning}
        rootIdx={rootIdx}
        patternKey={patternKey}
        labelMode={labelMode}
        displayMode={displayMode}
        fretStart={fretStart}
        fretEnd={fretEnd}
        onInstrumentChange={onInstrumentChange}
        onTuningChange={setTuningId}
        onRootChange={setRootIdx}
        onPatternChange={setPatternKey}
        onLabelChange={setLabelMode}
        onDisplayModeChange={setDisplayMode}
        onFretWindowChange={(s, e) => {
          setFretStart(s);
          setFretEnd(e);
        }}
      />

      <main className="grid overflow-hidden fw-main">
        <div className="overflow-auto p-6">
          <Fretboard
            tuning={tuning}
            rootIdx={rootIdx}
            patternKey={patternKey}
            labelMode={labelMode}
            displayMode={displayMode}
            fretStart={fretStart}
            fretEnd={fretEnd}
            manualNotes={manualNotes}
            flashKey={flashKey}
            onCellClick={onCellClick}
          />
          <div className="mt-6 text-[var(--text3)] font-mono" style={{ fontSize: "0.7rem", lineHeight: 1.7 }}>
            <span className="text-[var(--text2)]">tip</span> · click any note to hear it · press{" "}
            <kbd className="px-1.5 py-0.5 rounded" style={{ background: "var(--surface3)", border: "1px solid var(--border)" }}>space</kbd>{" "}
            to play the pattern · arrow keys shift the root
          </div>
        </div>
        <Sidebar
          rootName={rootName}
          rootIdx={rootIdx}
          patternKey={patternKey}
          onChordClick={onChordClick}
          onPlayPattern={onPlayPattern}
          onPlayChord={onPlayChord}
          onClearManual={onClearManual}
          hasManual={manualNotes.size > 0}
        />
      </main>
    </div>
  );
}
