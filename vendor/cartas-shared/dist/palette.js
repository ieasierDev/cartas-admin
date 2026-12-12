"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_ENVELOPE_COLOR = exports.COLOR_KEYS = exports.COLOR_PALETTE = void 0;
exports.colorByKey = colorByKey;
exports.isColorKey = isColorKey;
exports.colorHex = colorHex;
exports.colorLabel = colorLabel;
const colors_1 = require("./colors");
const SENTIMENT_COLORS = Object.entries(colors_1.COLOR_SENTIMENT_MAP).map(([key, entry]) => ({
    key,
    // "Vermelho — Amor" → label curto "Vermelho"; o sentimento vai à parte.
    label: entry.label.split(' — ')[0] ?? entry.label,
    hex: entry.hex,
    sentiment: entry.sentiment,
}));
const NEUTRAL_COLORS = [
    { key: 'marfim', label: 'Marfim', hex: '#FFFFF0', neutral: true },
    { key: 'bege', label: 'Bege', hex: '#E8DCC8', neutral: true },
    { key: 'cinza', label: 'Cinza', hex: '#95A5A6', neutral: true },
    { key: 'dourado', label: 'Dourado', hex: '#C9A227', neutral: true },
    { key: 'prateado', label: 'Prateado', hex: '#C0C0C0', neutral: true },
    { key: 'vinho', label: 'Vinho', hex: '#722F37', neutral: true },
];
/** Paleta completa (16 cores): 10 de sentimento + 6 neutras. */
exports.COLOR_PALETTE = [...SENTIMENT_COLORS, ...NEUTRAL_COLORS];
/** Chaves válidas da paleta (para validação zod e seletores). */
exports.COLOR_KEYS = exports.COLOR_PALETTE.map((c) => c.key);
/** Cor padrão do envelope quando o cliente não escolhe. */
exports.DEFAULT_ENVELOPE_COLOR = 'marfim';
/** Busca uma cor da paleta pela chave; retorna undefined se não existir. */
function colorByKey(key) {
    if (!key)
        return undefined;
    return exports.COLOR_PALETTE.find((c) => c.key === key);
}
/** Verdadeiro se a chave pertence à paleta. */
function isColorKey(key) {
    return colorByKey(key) !== undefined;
}
/** Hex da cor (com fallback seguro) — usado no preview, no PDF e no e-mail. */
function colorHex(key, fallback = '#F8F9FA') {
    return colorByKey(key)?.hex ?? fallback;
}
/** Label amigável da cor (ex.: "Dourado"); devolve a própria chave se desconhecida. */
function colorLabel(key) {
    return colorByKey(key)?.label ?? (key ?? '');
}
