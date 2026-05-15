export type PatternType = 'scale' | 'arp' | 'bebop' | 'interval';

export interface Pattern {
  name: string;
  intervals: readonly number[];
  type: PatternType;
  degrees: readonly string[];
  desc: string;
}

export const PATTERNS: Record<string, Pattern> = {
  major:          { name:'Major (Ionian)',      intervals:[0,2,4,5,7,9,11], type:'scale', degrees:['1','2','3','4','5','6','7'], desc:"The foundation of Western music. Bright, happy. Used in gospel choruses, smooth R&B hooks." },
  minor:          { name:'Natural Minor',       intervals:[0,2,3,5,7,8,10], type:'scale', degrees:['1','2','b3','4','5','b6','b7'], desc:"Dark but soulful. Core of neo-soul and blues, Coltrane, D'Angelo, Marvin Gaye all lived here." },
  dorian:         { name:'Dorian Mode',         intervals:[0,2,3,5,7,9,10], type:'scale', degrees:['1','2','b3','4','5','6','b7'], desc:"Minor feel with a raised 6th. The soul/jazz sweet spot, Miles Davis So What, Herbie, most D'Angelo." },
  phrygian:       { name:'Phrygian Mode',       intervals:[0,1,3,5,7,8,10], type:'scale', degrees:['1','b2','b3','4','5','b6','b7'], desc:'Dark, Spanish-flavored. Used for intensity and tension in jazz and gospel.' },
  lydian:         { name:'Lydian Mode',         intervals:[0,2,4,6,7,9,11], type:'scale', degrees:['1','2','3','#4','5','6','7'], desc:"Dreamy, floating quality. Joe Henderson, Herbie Hancock's lighter moments." },
  mixolydian:     { name:'Mixolydian Mode',     intervals:[0,2,4,5,7,9,10], type:'scale', degrees:['1','2','3','4','5','6','b7'], desc:'Major with a flat 7. Dominant territory, blues, funk, R&B. The b7 is everything.' },
  locrian:        { name:'Locrian Mode',        intervals:[0,1,3,5,6,8,10], type:'scale', degrees:['1','b2','b3','4','b5','b6','b7'], desc:'Unstable, dissonant. Used over min7b5 chords and for tension in jazz.' },
  harmonic_minor: { name:'Harmonic Minor',      intervals:[0,2,3,5,7,8,11], type:'scale', degrees:['1','2','b3','4','5','b6','7'], desc:'Classical meets Middle Eastern. The raised 7 creates strong dominant pull, big in gospel bridges.' },
  melodic_minor:  { name:'Melodic Minor',       intervals:[0,2,3,5,7,9,11], type:'scale', degrees:['1','2','b3','4','5','6','7'], desc:'Smooth ascending, gives you lydian dominant and altered from different modes. Jazz workhorse.' },
  phrygian_dom:   { name:'Phrygian Dominant',   intervals:[0,1,4,5,7,8,10], type:'scale', degrees:['1','b2','3','4','5','b6','b7'], desc:'5th mode of harmonic minor. Flamenco, Middle Eastern, and climactic gospel feel.' },
  lydian_dom:     { name:'Lydian Dominant',     intervals:[0,2,4,6,7,9,10], type:'scale', degrees:['1','2','3','#4','5','6','b7'], desc:'4th mode of melodic minor. Perfect over dominant chords. Smooth yet colorful.' },
  altered:        { name:'Altered Scale',       intervals:[0,1,3,4,6,8,10], type:'scale', degrees:['1','b2','#2','3','b5','b6','b7'], desc:'7th mode of melodic minor. All the alterations at once. The jazz go-to for tension on V7.' },
  whole_tone:     { name:'Whole Tone',          intervals:[0,2,4,6,8,10],   type:'scale', degrees:['1','2','3','#4','b6','b7'], desc:'Impressionist, floating, ambiguous. Debussy, Bill Evans, used over aug and dom7#5 chords.' },
  diminished_hw:  { name:'Diminished (H-W)',    intervals:[0,1,3,4,6,7,9,10], type:'scale', degrees:['1','b2','b3','3','b5','5','6','b7'], desc:'Over dom7b9 and dom7#9. Classic bebop tension scale.' },
  diminished_wh:  { name:'Diminished (W-H)',    intervals:[0,2,3,5,6,8,9,11], type:'scale', degrees:['1','2','b3','4','b5','b6','6','7'], desc:'Over diminished chords. Gospel climax moments, Jim Hall-style lines.' },
  chromatic:      { name:'Chromatic Scale',     intervals:[0,1,2,3,4,5,6,7,8,9,10,11], type:'scale', degrees:['1','b2','2','b3','3','4','b5','5','b6','6','b7','7'], desc:'All 12 tones. Bebop passing tones, gospel runs, chromatic approach.' },
  major_pent:     { name:'Major Pentatonic',    intervals:[0,2,4,7,9],      type:'scale', degrees:['1','2','3','5','6'], desc:'5 notes, no wrong ones. Gospel praise runs, R&B melodies, clean country-gospel.' },
  minor_pent:     { name:'Minor Pentatonic',    intervals:[0,3,5,7,10],     type:'scale', degrees:['1','b3','4','5','b7'], desc:'The foundation of blues and rock. BB King, Gary Clark Jr., every blues guitarist lives here.' },
  blues_minor:    { name:'Blues Scale (Minor)', intervals:[0,3,5,6,7,10],   type:'scale', degrees:['1','b3','4','b5','5','b7'], desc:'Minor pentatonic + the blue note (b5). The essential blues vocabulary.' },
  blues_major:    { name:'Blues Scale (Major)', intervals:[0,2,3,4,7,9],    type:'scale', degrees:['1','2','b3','3','5','6'], desc:'Major pent + b3. Gospel, country-blues, the happy blues sound of Robert Johnson.' },
  gospel_pent:    { name:'Gospel Pentatonic',   intervals:[0,2,5,7,10],     type:'scale', degrees:['1','2','4','5','b7'], desc:'Quartal-flavored 5-note set. Sits perfectly over ii-V-I gospel vamps and praise progressions.' },

  bebop_major:    { name:'Bebop Major',           intervals:[0,2,4,5,7,8,9,11], type:'bebop', degrees:['1','2','3','4','5','b6','6','7'],   desc:'Major scale + chromatic passing tone between 5 and 6. Keeps chord tones on downbeats when descending. Wes Montgomery, Joe Pass all day.' },
  bebop_dom:      { name:'Bebop Dominant',        intervals:[0,2,4,5,7,9,10,11], type:'bebop', degrees:['1','2','3','4','5','6','b7','7'],  desc:'Mixolydian + maj7 passing tone. The Charlie Parker / Dexter Gordon workhorse. The 7 is the chromatic connector.' },
  bebop_dorian:   { name:'Bebop Dorian',          intervals:[0,2,3,4,5,7,9,10], type:'bebop', degrees:['1','2','b3','3','4','5','6','b7'],  desc:'Dorian + chromatic major 3rd passing tone. The classic bebop ii chord approach.' },
  bebop_minor:    { name:'Bebop Minor (Natural)', intervals:[0,2,3,5,7,8,9,10], type:'bebop', degrees:['1','2','b3','4','5','b6','6','b7'], desc:'Natural minor + raised 6th passing tone. Hank Mobley, Sonny Rollins.' },
  bebop_harmonic: { name:'Bebop Harmonic Minor',  intervals:[0,2,3,5,7,8,10,11], type:'bebop', degrees:['1','2','b3','4','5','b6','b7','7'], desc:'Harmonic minor + chromatic passing b7. Coltrane minor lines.' },
  bebop_melodic:  { name:'Bebop Melodic Minor',   intervals:[0,2,3,5,7,8,9,11], type:'bebop', degrees:['1','2','b3','4','5','b6','6','7'],  desc:'Melodic minor + chromatic b6. Smooth ascending lines over im(maj7) and iim7b5.' },
  bebop_half_dim: { name:'Bebop Half-Diminished', intervals:[0,2,3,5,6,7,9,10], type:'bebop', degrees:['1','2','b3','4','b5','5','6','b7'], desc:'Locrian + natural 2 and natural 5 passing tones. Smooths out the iim7b5 sound.' },

  arp_maj:    { name:'Major 7 Arp',  intervals:[0,4,7,11],       type:'arp', degrees:['1','3','5','7'],         desc:'Imaj7. Smooth, lush. Anchor of neo-soul and jazz ballads.' },
  arp_min:    { name:'Minor 7 Arp',  intervals:[0,3,7,10],       type:'arp', degrees:['1','b3','5','b7'],       desc:'iim7 / vim7. Most common chord in soul, jazz, R&B.' },
  arp_dom7:   { name:'Dom 7 Arp',    intervals:[0,4,7,10],       type:'arp', degrees:['1','3','5','b7'],        desc:'V7. Tension chord. Needs to resolve. Blues all day long.' },
  arp_min7b5: { name:'Min7b5 Arp',   intervals:[0,3,6,10],       type:'arp', degrees:['1','b3','b5','b7'],      desc:'iim7b5 (half-dim). Common in minor ii-V-i progressions.' },
  arp_dim7:   { name:'Dim 7 Arp',    intervals:[0,3,6,9],        type:'arp', degrees:['1','b3','b5','bb7'],     desc:'Fully symmetric. Gospel passing chord, diminished tension.' },
  arp_maj9:   { name:'Major 9 Arp',  intervals:[0,4,7,11,14],    type:'arp', degrees:['1','3','5','7','9'],     desc:'Imaj9. Lush and bright. Neo-soul staple, think Musiq Soulchild.' },
  arp_min9:   { name:'Minor 9 Arp',  intervals:[0,3,7,10,14],    type:'arp', degrees:['1','b3','5','b7','9'],   desc:"iim9. Warm, dark, and soulful. D'Angelo, Erykah Badu harmonic world." },
  arp_dom9:   { name:'Dom 9 Arp',    intervals:[0,4,7,10,14],    type:'arp', degrees:['1','3','5','b7','9'],    desc:'V9. Adds color to the dominant. Funky, soulful resolution waiting to happen.' },
  arp_dom13:  { name:'Dom 13 Arp',   intervals:[0,4,7,10,14,21], type:'arp', degrees:['1','3','5','b7','9','13'], desc:'V13. Full dominant extended. Gospel and jazz swing.' },
  arp_min11:  { name:'Minor 11 Arp', intervals:[0,3,7,10,14,17], type:'arp', degrees:['1','b3','5','b7','9','11'], desc:'iim11. Open and floating. Robert Glasper territory.' },
  arp_maj6:   { name:'Major 6 Arp',  intervals:[0,4,7,9],        type:'arp', degrees:['1','3','5','6'],         desc:'I6. Alternative to maj7, less tension, more vintage feel. Old school soul.' },
  arp_min6:   { name:'Minor 6 Arp',  intervals:[0,3,7,9],        type:'arp', degrees:['1','b3','5','6'],        desc:'im6. Dorian sound condensed. Mellow, bittersweet.' },
  arp_7b9:    { name:'Dom 7b9 Arp',  intervals:[0,4,7,10,13],    type:'arp', degrees:['1','3','5','b7','b9'],   desc:'V7b9. Dark, Spanish, gospel intensity. Resolves hard.' },
  arp_7s9:    { name:'Dom 7#9 Arp',  intervals:[0,4,7,10,15],    type:'arp', degrees:['1','3','5','b7','#9'],   desc:'The Hendrix chord. Blues-jazz tension that stings.' },
  arp_7s11:   { name:'Dom 7#11 Arp', intervals:[0,4,7,10,18],    type:'arp', degrees:['1','3','5','b7','#11'],  desc:'Lydian dominant flavor. Smooth tension, floats above the changes.' },
  arp_sus2:   { name:'Sus2 Arp',     intervals:[0,2,7],          type:'arp', degrees:['1','2','5'],             desc:'Open, ambiguous. Modern soul, Snarky Puppy-style voicings.' },
  arp_sus4:   { name:'Sus4 Arp',     intervals:[0,5,7],          type:'arp', degrees:['1','4','5'],             desc:'Floating, unresolved. Gospel vamps, Stevie Wonder sus chord magic.' },

  int_m2:  { name:'Minor 2nd',    intervals:[0,1],  type:'interval', degrees:['1','b2'],  desc:'Half step. Maximum dissonance. Used for tension.' },
  int_M2:  { name:'Major 2nd',    intervals:[0,2],  type:'interval', degrees:['1','2'],   desc:'Whole step. The sus2 sound. Open and airy.' },
  int_m3:  { name:'Minor 3rd',    intervals:[0,3],  type:'interval', degrees:['1','b3'],  desc:'Minor third. The blues interval. Bends here all day.' },
  int_M3:  { name:'Major 3rd',    intervals:[0,4],  type:'interval', degrees:['1','3'],   desc:'Major third. Bright, defines major quality.' },
  int_P4:  { name:'Perfect 4th',  intervals:[0,5],  type:'interval', degrees:['1','4'],   desc:'Perfect 4th. Quartal harmony foundation. McCoy Tyner.' },
  int_A4:  { name:'Tritone',      intervals:[0,6],  type:'interval', degrees:['1','b5'],  desc:'Tritone / dim5. Maximum tension in tonal music.' },
  int_P5:  { name:'Perfect 5th',  intervals:[0,7],  type:'interval', degrees:['1','5'],   desc:'Perfect 5th. The power interval, open, stable.' },
  int_m6:  { name:'Minor 6th',    intervals:[0,8],  type:'interval', degrees:['1','b6'],  desc:'Minor 6th. Bittersweet, surprising. Used in ballads.' },
  int_M6:  { name:'Major 6th',    intervals:[0,9],  type:'interval', degrees:['1','6'],   desc:'Major 6th. Sweet, vintage. Major 6 chords, My Favorite Things.' },
  int_m7:  { name:'Minor 7th',    intervals:[0,10], type:'interval', degrees:['1','b7'],  desc:'Minor 7th. The soul interval. Every dom7 and min7 chord.' },
  int_M7:  { name:'Major 7th',    intervals:[0,11], type:'interval', degrees:['1','7'],   desc:'Major 7th. One half step from the root. Lush, yearning.' },
  int_oct: { name:'Octave',       intervals:[0,12], type:'interval', degrees:['1','8'],   desc:'Octave. Same note higher. Check your position shifts.' },
};

export const QUICK_CHORDS: Record<string, readonly (readonly [string, string])[]> = {
  bebop_dom:      [['V7','arp_dom7'],['V9','arp_dom9'],['V13','arp_dom13'],['V7b9','arp_7b9'],['V7#9','arp_7s9'],['V7#11','arp_7s11']],
  bebop_dorian:   [['iim7','arp_min'],['iim9','arp_min9'],['iim11','arp_min11'],['IV7','arp_dom7'],['Imaj7','arp_maj'],['IV9','arp_dom9']],
  bebop_major:    [['Imaj7','arp_maj'],['Imaj9','arp_maj9'],['V7','arp_dom7'],['V9','arp_dom9'],['iim7','arp_min'],['vim7','arp_min']],
  bebop_minor:    [['im7','arp_min'],['im9','arp_min9'],['ivm7','arp_min'],['bVImaj7','arp_maj'],['V7b9','arp_7b9'],['iim7b5','arp_min7b5']],
  bebop_harmonic: [['im(maj7)','arp_maj'],['iim7b5','arp_min7b5'],['V7b9','arp_7b9'],['bVImaj7','arp_maj'],['idim7','arp_dim7'],['V7','arp_dom7']],
  bebop_melodic:  [['im(maj7)','arp_maj'],['iim7b5','arp_min7b5'],['bIImaj7','arp_maj'],['V7#11','arp_7s11'],['bVIImaj7','arp_maj'],['ivm7','arp_min']],
  bebop_half_dim: [['iim7b5','arp_min7b5'],['V7b9','arp_7b9'],['idim7','arp_dim7'],['bVImaj7','arp_maj'],['bIImaj7','arp_maj'],['im7','arp_min']],
  dorian:         [['iim7','arp_min'],['iim9','arp_min9'],['IV7','arp_dom7'],['Vmaj7','arp_maj'],['IV9','arp_dom9'],['im11','arp_min11']],
  mixolydian:     [['I7','arp_dom7'],['I9','arp_dom9'],['IV','arp_maj'],['bVII','arp_maj'],['I13','arp_dom13'],['bVIImaj7','arp_maj']],
  blues_minor:    [['i7','arp_min'],['IV7','arp_dom7'],['V7','arp_dom7'],['V7b9','arp_7b9'],['V7#9','arp_7s9'],['idim7','arp_dim7']],
  minor:          [['im7','arp_min'],['iim7b5','arp_min7b5'],['bIIImaj7','arp_maj'],['ivm7','arp_min'],['v7','arp_min'],['bVImaj7','arp_maj']],
  major:          [['Imaj7','arp_maj'],['iim7','arp_min'],['iiim7','arp_min'],['IVmaj7','arp_maj'],['V7','arp_dom7'],['vim7','arp_min']],
};

export const RELATED: Record<string, string> = {
  bebop_dom:      'The Charlie Parker scale. Run it over any V7. Key insight: descending lines land chord tones on beats 1 and 3. Transcribe Donna Lee, Anthropology, Ko-Ko to hear it in action.',
  bebop_dorian:   'ii chord bebop vocabulary. Pairs directly with bebop dominant for smooth ii-V lines. Wes Montgomery used this constantly, the major 3rd passing tone is the magic note.',
  bebop_major:    'Over Imaj7 chords. The chromatic b6/6 between 5 and 7 keeps the line flowing. Joe Pass, Barney Kessel, Grant Green.',
  bebop_minor:    "Hard bop minor language. The raised 6 gives you the same rhythmic geometry as bebop major but darker. Hank Mobley's This I Dig of You is a masterclass.",
  bebop_harmonic: 'Harmonic minor with bebop smoothness. The b7 passing tone bridges the aug2 gap that makes harmonic minor hard to run through fast.',
  bebop_melodic:  'Less common but extremely useful over im(maj7). Post-bop vocabulary, closer to Coltrane than Parker.',
  bebop_half_dim: 'The iim7b5 problem solver. Locrian is hard to make sound musical; this adds natural 2 and 5 as passing tones.',
  dorian:         'Common in: So What (Miles), Chameleon (Herbie), Pony (Kaytranada). Use over iim7 in jazz. Works great for neo-soul vamps.',
  mixolydian:     'Dominant scale. R&B and funk go-to. Think Papa Was a Rolling Stone, Give It Up Or Turn It Loose.',
  blues_minor:    "Every blues soloist's home base. BB King, Albert King, Gary Clark Jr. Bend b3 to 3 for that blues cry.",
  minor:          'Natural minor. Common in soul ballads. Pair with iv chord for that classic gospel cadence.',
  major:          'Gospel choruses love the major scale. Add chromatic passing tones between 3-4 and 7-1 for bebop flavor.',
  harmonic_minor: 'The V7b9 becomes natural from this scale. Gospel bridges, flamenco-jazz crossovers.',
  altered:        'The jazz tension scale over V7 chords. All the alterations, b9 #9 #11 b13. Resolves explosively to I.',
  major_pent:     '5 notes, zero wrong choices. Good for gospel call-and-response, R&B hooks.',
  minor_pent:     'Start here. End here. Everything between is seasoning.',
  gospel_pent:    'Quartal stacks sound amazing from this scale. Try 1-4-5 voicings up the neck.',
  arp_maj:        'Voice lead into this from iim7 for the classic jazz ii-V-I resolution.',
  arp_min:        'The ii chord arpeggio. Use dorian scale around it for color.',
  arp_dom7:       'The V7. Needs to go somewhere. Use altered scale over it in jazz contexts.',
  arp_7s9:        'The Hendrix chord. Also used heavily in gospel and funk, Stevie Wonder, Earth Wind & Fire.',
  whole_tone:     'Bill Evans, Herbie Hancock. All intervals are whole steps. Two whole tone scales cover all 12 notes.',
};

export const PATTERN_GROUPS = [
  {
    label: 'Scales',
    keys: ['major','minor','dorian','phrygian','lydian','mixolydian','locrian','harmonic_minor','melodic_minor','phrygian_dom','lydian_dom','altered','whole_tone','diminished_hw','diminished_wh','chromatic'],
  },
  {
    label: 'Bebop Scales',
    keys: ['bebop_major','bebop_dom','bebop_dorian','bebop_minor','bebop_harmonic','bebop_melodic','bebop_half_dim'],
  },
  {
    label: 'Pentatonic / Blues',
    keys: ['major_pent','minor_pent','blues_minor','blues_major','gospel_pent'],
  },
  {
    label: 'Arpeggios',
    keys: ['arp_maj','arp_min','arp_dom7','arp_min7b5','arp_dim7','arp_maj9','arp_min9','arp_dom9','arp_dom13','arp_min11','arp_maj6','arp_min6','arp_7b9','arp_7s9','arp_7s11','arp_sus2','arp_sus4'],
  },
  {
    label: 'Intervals',
    keys: ['int_m2','int_M2','int_m3','int_M3','int_P4','int_A4','int_P5','int_m6','int_M6','int_m7','int_M7','int_oct'],
  },
] as const;

export function patternTypeLabel(t: PatternType): string {
  switch (t) {
    case 'arp': return 'Arpeggio';
    case 'bebop': return 'Bebop Scale';
    case 'interval': return 'Interval';
    default: return 'Scale';
  }
}
