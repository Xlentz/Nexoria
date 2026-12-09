/**
 * Short-answer comparison shared by knowledge worlds and the thinking workshop.
 *
 * Step 1 applies the rules declared in the task (`trim`, `collapse-whitespace`,
 * `case-insensitive`). Step 2 is a tolerant German canonical form that accepts
 * harmless spelling variants without accepting different answers:
 *   - leading article ("der Mond", "ein Atom"), only if a word follows
 *   - trailing sentence punctuation ("Mond.")
 *   - hyphen between letters ("Kuiper-Gürtel" = "Kuipergürtel")
 *   - umlaut transliteration ("Traegheit" = "Trägheit", "ss" = "ß")
 *   - typographic minus and quotes
 *   - German number words zero to twenty ("zwei" = "2")
 * A minus sign before a digit is never removed, so "-3" never equals "3".
 */

const RULES = {
  trim: (value) => value.trim(),
  'collapse-whitespace': (value) => value.replace(/\s+/g, ' '),
  'case-insensitive': (value) => value.toLocaleLowerCase('de-DE'),
};

export function applyNormalizationRules(value, rules) {
  let normalized = String(value);
  for (const name of ['trim', 'collapse-whitespace', 'case-insensitive']) {
    if (rules.includes(name)) normalized = RULES[name](normalized);
  }
  return normalized;
}

const ARTICLES = /^(?:der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\s+(?=\S)/;
const NUMBER_WORDS = new Map([
  ['null', '0'], ['eins', '1'], ['ein', '1'], ['eine', '1'], ['zwei', '2'], ['drei', '3'], ['vier', '4'],
  ['fünf', '5'], ['fuenf', '5'], ['sechs', '6'], ['sieben', '7'], ['acht', '8'], ['neun', '9'], ['zehn', '10'],
  ['elf', '11'], ['zwölf', '12'], ['zwoelf', '12'], ['dreizehn', '13'], ['vierzehn', '14'], ['fünfzehn', '15'],
  ['fuenfzehn', '15'], ['sechzehn', '16'], ['siebzehn', '17'], ['achtzehn', '18'], ['neunzehn', '19'], ['zwanzig', '20'],
]);

export function canonicalAnswer(value) {
  let text = String(value)
    .normalize('NFC')
    .replace(/[−‒–—]/g, '-') // typographic minus / dashes
    .replace(/[„“”‚‘’"'«»]/g, '')
    .toLocaleLowerCase('de-DE')
    .replace(/\s+/g, ' ')
    .trim();
  text = text.replace(/[.!?;:,]+$/u, '').trim();
  if (NUMBER_WORDS.has(text)) return NUMBER_WORDS.get(text);
  text = text.replace(ARTICLES, '');
  text = text.replace(/(\p{L})\s*[-‐‑]\s*(?=\p{L})/gu, '$1');
  text = text.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  text = text.replace(/\s+/g, ' ').trim();
  return NUMBER_WORDS.get(text) ?? text;
}

export function isAcceptedAnswer(input, acceptedAnswers, rules) {
  if (typeof input !== 'string' || input.trim().length === 0) return false;
  const strict = applyNormalizationRules(input, rules);
  if (acceptedAnswers.some((accepted) => applyNormalizationRules(accepted, rules) === strict)) return true;
  const tolerant = canonicalAnswer(input);
  if (!tolerant) return false;
  return acceptedAnswers.some((accepted) => canonicalAnswer(accepted) === tolerant);
}
