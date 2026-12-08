/**
 * Artists from Cambodia and artists who work in Cambodia, listed on /artists/ (names only).
 *
 * - Write each name the way it should appear. The list sorts itself A to Z, by the first letter of the name as written.
 * - To file a name under another word (for example a surname), use the longer form:
 *     { name: 'Marc Chagall', sort: 'Chagall Marc' }
 *   Cambodian names are normally written family name first ('Vann Nath'), which already sorts correctly.
 * - Accents are ignored when sorting; names that do not start with a Latin letter go in "Other" at the end.
 * - Add only names that are accurate and that you are comfortable publishing. To remove someone, delete the line.
 */
export type ArtistEntry = string | { name: string; sort: string };

export const artists: ArtistEntry[] = [
  // 'Vann Nath',
];
