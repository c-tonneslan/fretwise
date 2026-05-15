"use client";

import { NOTE_LABELS, NOTES } from "@/lib/notes";
import { PATTERNS, PATTERN_GROUPS } from "@/lib/theory";
import { TUNINGS, type Instrument, type Tuning } from "@/lib/tunings";
import type { LabelMode, DisplayMode } from "./Fretboard";

interface Props {
  instrument: Instrument;
  tuning: Tuning;
  rootIdx: number;
  patternKey: string;
  labelMode: LabelMode;
  displayMode: DisplayMode;
  fretStart: number;
  fretEnd: number;
  onInstrumentChange: (i: Instrument) => void;
  onTuningChange: (id: string) => void;
  onRootChange: (idx: number) => void;
  onPatternChange: (key: string) => void;
  onLabelChange: (m: LabelMode) => void;
  onDisplayModeChange: (m: DisplayMode) => void;
  onFretWindowChange: (start: number, end: number) => void;
}

export default function Controls({
  instrument,
  tuning,
  rootIdx,
  patternKey,
  labelMode,
  displayMode,
  fretStart,
  fretEnd,
  onInstrumentChange,
  onTuningChange,
  onRootChange,
  onPatternChange,
  onLabelChange,
  onDisplayModeChange,
  onFretWindowChange,
}: Props) {
  const tunings = TUNINGS.filter((t) => t.instrument === instrument);

  return (
    <div
      className="px-6 py-4 flex flex-wrap gap-4 items-end"
      style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}
    >
      <ControlGroup label="Instrument">
        <div className="flex border rounded-lg overflow-hidden" style={{ borderColor: "var(--border2)" }}>
          {(["guitar", "bass"] as const).map((inst) => (
            <button
              key={inst}
              type="button"
              onClick={() => onInstrumentChange(inst)}
              className="px-4 py-1.5 text-[0.78rem] font-semibold tracking-wider uppercase transition-all"
              style={{
                background: instrument === inst ? "var(--gold)" : "transparent",
                color: instrument === inst ? "var(--bg)" : "var(--text2)",
                border: "none",
              }}
            >
              {inst}
            </button>
          ))}
        </div>
      </ControlGroup>

      <ControlGroup label="Tuning">
        <Select value={tuning.id} onChange={onTuningChange}>
          {tunings.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </Select>
      </ControlGroup>

      <ControlGroup label="Root Note">
        <Select value={String(rootIdx)} onChange={(v) => onRootChange(Number(v))}>
          {NOTES.map((n, i) => (
            <option key={n} value={i}>{NOTE_LABELS[n]}</option>
          ))}
        </Select>
      </ControlGroup>

      <ControlGroup label="Pattern">
        <Select value={patternKey} onChange={onPatternChange}>
          {PATTERN_GROUPS.map((group) => (
            <optgroup key={group.label} label={`— ${group.label} —`}>
              {group.keys.map((k) => (
                <option key={k} value={k}>{PATTERNS[k].name}</option>
              ))}
            </optgroup>
          ))}
        </Select>
      </ControlGroup>

      <ControlGroup label="Display Labels">
        <ButtonRow
          options={[
            { value: "note", label: "Notes" },
            { value: "interval", label: "Intervals" },
            { value: "degree", label: "Degrees" },
            { value: "none", label: "Dots" },
          ]}
          value={labelMode}
          onChange={(v) => onLabelChange(v as LabelMode)}
        />
      </ControlGroup>

      <ControlGroup label="Fret Window">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[var(--gold)] text-center" style={{ fontSize: "0.75rem", minWidth: 24 }}>{fretStart}</span>
          <input
            type="range"
            min={0}
            max={16}
            value={fretStart}
            onChange={(e) => {
              const v = Number(e.target.value);
              onFretWindowChange(v, Math.max(fretEnd, v + 4));
            }}
            style={{ minWidth: 90 }}
          />
          <span className="font-mono text-[var(--text3)]" style={{ fontSize: "0.75rem" }}>–</span>
          <input
            type="range"
            min={4}
            max={24}
            value={fretEnd}
            onChange={(e) => {
              const v = Number(e.target.value);
              onFretWindowChange(Math.min(fretStart, v - 4), v);
            }}
            style={{ minWidth: 90 }}
          />
          <span className="font-mono text-[var(--gold)] text-center" style={{ fontSize: "0.75rem", minWidth: 24 }}>{fretEnd}</span>
        </div>
      </ControlGroup>

      <ControlGroup label="Mode">
        <ButtonRow
          options={[
            { value: "view", label: "View" },
            { value: "draw", label: "Draw" },
          ]}
          value={displayMode}
          onChange={(v) => onDisplayModeChange(v as DisplayMode)}
        />
      </ControlGroup>
    </div>
  );
}

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="uppercase"
        style={{
          fontSize: "0.62rem",
          fontWeight: 600,
          color: "var(--text3)",
          letterSpacing: "0.12em",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Select({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md px-2.5 py-1.5"
      style={{
        background: "var(--surface3)",
        border: "1px solid var(--border)",
        color: "var(--text)",
        fontSize: "0.82rem",
        minWidth: 140,
      }}
    >
      {children}
    </select>
  );
}

function ButtonRow({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="rounded-md px-3 py-1.5 transition-all"
            style={{
              background: active ? "var(--surface2)" : "var(--surface3)",
              border: `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
              color: active ? "var(--gold)" : "var(--text2)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
