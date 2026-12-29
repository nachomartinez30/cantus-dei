export type Song = { id: string; title: string };
export type Moment = { id: string; name: string; songs: Song[] };

/** Placeholder songs until the real repertoire is defined. */
function mockSongs(momentId: string, label: string): Song[] {
  return [1, 2, 3].map((n) => ({ id: `${momentId}-${n}`, title: `${label} ${n}` }));
}

/** Moments of the Mass, in liturgical order. */
export const moments: Moment[] = [
  { id: "entrada", name: "Entrada", songs: mockSongs("entrada", "Canto de entrada") },
  { id: "kyrie", name: "Kyrie", songs: mockSongs("kyrie", "Kyrie") },
  { id: "gloria", name: "Gloria", songs: mockSongs("gloria", "Gloria") },
  { id: "aleluya", name: "Aleluya", songs: mockSongs("aleluya", "Aleluya") },
  { id: "ofertorio", name: "Ofertorio", songs: mockSongs("ofertorio", "Canto de ofertorio") },
  { id: "santo", name: "Santo", songs: mockSongs("santo", "Santo") },
  { id: "cordero", name: "Cordero de Dios", songs: mockSongs("cordero", "Cordero de Dios") },
  { id: "comunion", name: "Comunión / Postcomunión", songs: mockSongs("comunion", "Canto de comunión") },
  { id: "salida", name: "Salida", songs: mockSongs("salida", "Canto de salida") },
];
