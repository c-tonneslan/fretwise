export const NOTES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'] as const;
export type NoteName = typeof NOTES[number];

export const NOTE_LABELS: Record<NoteName, string> = {
  'C':'C','C#':'C#/Db','D':'D','D#':'D#/Eb','E':'E','F':'F',
  'F#':'F#/Gb','G':'G','G#':'G#/Ab','A':'A','A#':'A#/Bb','B':'B',
};

export function noteIndex(name: string): number {
  const clean = name.split('/')[0] as NoteName;
  return NOTES.indexOf(clean);
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function fretMidi(openMidi: number, fret: number): number {
  return openMidi + fret;
}

export function fretPitchClass(openMidi: number, fret: number): number {
  return (openMidi + fret) % 12;
}

export function isInPattern(noteIdx: number, rootIdx: number, intervals: readonly number[]): boolean {
  const rel = (noteIdx - rootIdx + 12) % 12;
  return intervals.some(i => (i % 12) === rel);
}

export function getDegreeLabel(
  noteIdx: number,
  rootIdx: number,
  intervals: readonly number[],
  degrees: readonly string[],
): string {
  const rel = (noteIdx - rootIdx + 12) % 12;
  const idx = intervals.findIndex(i => (i % 12) === rel);
  return idx >= 0 ? degrees[idx] : '';
}
