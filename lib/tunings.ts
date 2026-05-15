export type Instrument = 'guitar' | 'bass';

export interface Tuning {
  id: string;
  name: string;
  instrument: Instrument;
  strings: readonly string[];
  midi: readonly number[];
}

// MIDI numbers are real pitches so the synth sounds correct.
// Strings are listed high-to-low so they render top-down on the page.
export const TUNINGS: readonly Tuning[] = [
  {
    id: 'standard',
    name: 'Standard',
    instrument: 'guitar',
    strings: ['E','B','G','D','A','E'],
    midi: [64, 59, 55, 50, 45, 40],
  },
  {
    id: 'drop-d',
    name: 'Drop D',
    instrument: 'guitar',
    strings: ['E','B','G','D','A','D'],
    midi: [64, 59, 55, 50, 45, 38],
  },
  {
    id: 'dadgad',
    name: 'DADGAD',
    instrument: 'guitar',
    strings: ['D','A','G','D','A','D'],
    midi: [62, 57, 55, 50, 45, 38],
  },
  {
    id: 'open-g',
    name: 'Open G',
    instrument: 'guitar',
    strings: ['D','B','G','D','G','D'],
    midi: [62, 59, 55, 50, 43, 38],
  },
  {
    id: 'open-d',
    name: 'Open D',
    instrument: 'guitar',
    strings: ['D','A','F#','D','A','D'],
    midi: [62, 57, 54, 50, 45, 38],
  },
  {
    id: 'half-down',
    name: 'Half Step Down',
    instrument: 'guitar',
    strings: ['Eb','Bb','Gb','Db','Ab','Eb'],
    midi: [63, 58, 54, 49, 44, 39],
  },
  {
    id: 'whole-down',
    name: 'Whole Step Down',
    instrument: 'guitar',
    strings: ['D','A','F','C','G','D'],
    midi: [62, 57, 53, 48, 43, 38],
  },
  {
    id: 'bass-standard',
    name: 'Standard',
    instrument: 'bass',
    strings: ['G','D','A','E'],
    midi: [43, 38, 33, 28],
  },
  {
    id: 'bass-drop-d',
    name: 'Drop D',
    instrument: 'bass',
    strings: ['G','D','A','D'],
    midi: [43, 38, 33, 26],
  },
  {
    id: 'bass-5',
    name: '5-String',
    instrument: 'bass',
    strings: ['G','D','A','E','B'],
    midi: [43, 38, 33, 28, 23],
  },
] as const;

export function getTuning(id: string): Tuning {
  return TUNINGS.find(t => t.id === id) ?? TUNINGS[0];
}

export function tuningsFor(instrument: Instrument): readonly Tuning[] {
  return TUNINGS.filter(t => t.instrument === instrument);
}
