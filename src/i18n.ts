export type Lang = 'pt' | 'en';
/** [português, english]: the tuple type keeps both languages in step. */
export type L = readonly [pt: string, en: string];
export const tr = (lang: Lang) => (text: L) => text[lang === 'pt' ? 0 : 1];
