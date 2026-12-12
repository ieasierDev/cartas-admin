export const FONT_OPTIONS = [
    {
        key: 'classica',
        label: 'Clássica',
        description: 'Serifada tradicional, atemporal',
        cssFamily: "Georgia, 'Times New Roman', Times, serif",
        pdfFont: 'TimesRoman',
        pdfFontBold: 'TimesRomanBold',
        pdfFontItalic: 'TimesRomanItalic',
    },
    {
        key: 'elegante',
        label: 'Elegante',
        description: 'Serifada refinada, ideal para convites formais',
        cssFamily: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif",
        pdfFont: 'TimesRoman',
        pdfFontBold: 'TimesRomanBold',
        pdfFontItalic: 'TimesRomanItalic',
    },
    {
        key: 'manuscrita',
        label: 'Manuscrita',
        description: 'Imita a escrita à mão, pessoal e afetiva',
        cssFamily: "'Segoe Script', 'Brush Script MT', 'Apple Chancery', cursive",
        pdfFont: 'TimesRomanItalic',
        pdfFontBold: 'TimesRomanBoldItalic',
        pdfFontItalic: 'TimesRomanItalic',
    },
    {
        key: 'moderna',
        label: 'Moderna',
        description: 'Sem serifa, limpa e direta',
        cssFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        pdfFont: 'Helvetica',
        pdfFontBold: 'HelveticaBold',
        pdfFontItalic: 'HelveticaOblique',
    },
    {
        key: 'maquina',
        label: 'Máquina de escrever',
        description: 'Monoespaçada, charme vintage',
        cssFamily: "'Courier New', Courier, monospace",
        pdfFont: 'Courier',
        pdfFontBold: 'CourierBold',
        pdfFontItalic: 'CourierOblique',
    },
    {
        key: 'bastao',
        label: 'Bastão',
        description: 'Letra de forma, limpa e legível',
        cssFamily: "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif",
        pdfFont: 'Helvetica',
        pdfFontBold: 'HelveticaBold',
        pdfFontItalic: 'HelveticaOblique',
    },
    {
        key: 'cursiva',
        label: 'Cursiva',
        description: 'Letra cursiva, como escrita à mão',
        cssFamily: "'Segoe Print', 'Bradley Hand', 'Comic Sans MS', cursive",
        pdfFont: 'TimesRomanItalic',
        pdfFontBold: 'TimesRomanBoldItalic',
        pdfFontItalic: 'TimesRomanItalic',
    },
];
/** Chaves válidas de fonte (para validação zod e seletores). */
export const FONT_KEYS = FONT_OPTIONS.map((f) => f.key);
/** Fonte padrão quando o cliente não escolhe. */
export const DEFAULT_FONT = 'classica';
/**
 * Fontes permitidas no modo autoral: só Bastão (letra de forma) ou Cursiva
 * (letra manuscrita). Nos modos IA e híbrido valem todas as fontes curadas.
 */
export const AUTHORIAL_FONT_KEYS = ['bastao', 'cursiva'];
/** Fonte padrão do modo autoral quando o cliente não escolhe. */
export const DEFAULT_AUTHORIAL_FONT = 'cursiva';
/** Opções de fonte disponíveis para um modo de escrita. */
export function fontOptionsForWritingMode(mode) {
    if (mode === 'authorial') {
        return FONT_OPTIONS.filter((f) => AUTHORIAL_FONT_KEYS.includes(f.key));
    }
    return FONT_OPTIONS;
}
/** Verdadeiro se a fonte pode ser usada no modo de escrita. */
export function isFontAllowedForWritingMode(mode, key) {
    if (!isFontKey(key))
        return false;
    if (mode === 'authorial')
        return AUTHORIAL_FONT_KEYS.includes(key);
    return true;
}
/**
 * Fonte efetiva ao trocar de modo: no autoral, fonte fora de Bastão/Cursiva
 * vira Cursiva; nos demais modos a fonte atual é mantida.
 */
export function fontForWritingMode(mode, current) {
    if (mode === 'authorial' && !AUTHORIAL_FONT_KEYS.includes(current)) {
        return DEFAULT_AUTHORIAL_FONT;
    }
    return current;
}
/** Busca uma fonte pela chave; retorna undefined se não existir. */
export function fontByKey(key) {
    if (!key)
        return undefined;
    return FONT_OPTIONS.find((f) => f.key === key);
}
/** Verdadeiro se a chave pertence à lista de fontes. */
export function isFontKey(key) {
    return fontByKey(key) !== undefined;
}
/** Pilha CSS da fonte (com fallback para a clássica). */
export function fontCssFamily(key) {
    return (fontByKey(key) ?? FONT_OPTIONS[0]).cssFamily;
}
/** Label amigável da fonte (ex.: "Manuscrita"). */
export function fontLabel(key) {
    return fontByKey(key)?.label ?? (key ?? '');
}
