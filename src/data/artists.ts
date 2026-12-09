/**
 * Artists from Cambodia and artists who work in Cambodia, listed on /artists/ (names only).
 *
 * - Write each name the way it should appear. The list sorts itself A to Z, by the first word of the name as written.
 * - To file a name under another word (for example a surname), use the longer form:
 *     { name: 'Marc Chagall', sort: 'Chagall Marc' }
 *   Cambodian names are normally written family name first ('Vann Nath'), which already sorts correctly.
 * - Accents are ignored when sorting.
 * - Add only names that are accurate and that you are comfortable publishing. To remove someone, delete the line.
 */
export type ArtistEntry = string | { name: string; sort: string };

export const artists: ArtistEntry[] = [
  'Takakazu Yamada',
  'Cyril Berthet',
  'Luna Kol',
  'Roma',
  'Christian Develter',
  'Andre Nadal',
  'Chuon Ramya',
  'Chhoeun Channy',
  'Nou Sary',
  'Chan Dany',
  'Yim Maline',
  'Chhim Sothy',
  'Thun Dina',
  'Svay Sareth',
  'Stéphanie Henry-Seguin',
  'Theo Vallier',
  'Im Pesey',
  'Chov Theanly',
  'Thang Sothea',
  'Nout Daro',
  'Morrison Polkinghorne',
  'Dina Chhan',
  'Neak Sophal',
  'Kim Hak',
  'Lisa Mam',
  'Stéphane Delaprée (Stef)',
];
