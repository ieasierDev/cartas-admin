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
];
/** Chaves válidas de fonte (para validação zod e seletores). */
export const FONT_KEYS = FONT_OPTIONS.map((f) => f.key);
/** Fonte padrão quando o cliente não escolhe. */
export const DEFAULT_FONT = 'classica';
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
