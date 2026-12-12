"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_FONT = exports.FONT_KEYS = exports.FONT_OPTIONS = void 0;
exports.fontByKey = fontByKey;
exports.isFontKey = isFontKey;
exports.fontCssFamily = fontCssFamily;
exports.fontLabel = fontLabel;
exports.FONT_OPTIONS = [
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
exports.FONT_KEYS = exports.FONT_OPTIONS.map((f) => f.key);
/** Fonte padrão quando o cliente não escolhe. */
exports.DEFAULT_FONT = 'classica';
/** Busca uma fonte pela chave; retorna undefined se não existir. */
function fontByKey(key) {
    if (!key)
        return undefined;
    return exports.FONT_OPTIONS.find((f) => f.key === key);
}
/** Verdadeiro se a chave pertence à lista de fontes. */
function isFontKey(key) {
    return fontByKey(key) !== undefined;
}
/** Pilha CSS da fonte (com fallback para a clássica). */
function fontCssFamily(key) {
    return (fontByKey(key) ?? exports.FONT_OPTIONS[0]).cssFamily;
}
/** Label amigável da fonte (ex.: "Manuscrita"). */
function fontLabel(key) {
    return fontByKey(key)?.label ?? (key ?? '');
}
