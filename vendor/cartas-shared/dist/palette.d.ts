import type { ColorKey, Sentiment } from './types';
/**
 * Paleta curada de cores da correspondência (cartão e envelope).
 *
 * - As 10 cores de sentimento vêm de COLOR_SENTIMENT_MAP (colors.ts) e são
 *   as cores dos cartões do catálogo.
 * - As cores neutras (marfim, bege, cinza, dourado, prateado, vinho) foram
 *   acrescentadas pensando no envelope e em convites (casamento, formatura,
 *   eventos formais), mas podem ser usadas nos dois seletores: a cor do
 *   cartão e a cor do envelope são escolhas independentes.
 *
 * A cor escolhida é persistida como a chave (string) desta paleta, então a
 * paleta pode crescer sem migração de banco.
 */
export interface PaletteColor {
    key: ColorKey;
    label: string;
    hex: string;
    /** Sentimento associado (só nas 10 cores do catálogo). */
    sentiment?: Sentiment;
    /** Verdadeiro nas cores neutras acrescentadas para envelope/convites. */
    neutral?: boolean;
}
/** Paleta completa (16 cores): 10 de sentimento + 6 neutras. */
export declare const COLOR_PALETTE: PaletteColor[];
/** Chaves válidas da paleta (para validação zod e seletores). */
export declare const COLOR_KEYS: [ColorKey, ...ColorKey[]];
/** Cor padrão do envelope quando o cliente não escolhe. */
export declare const DEFAULT_ENVELOPE_COLOR: ColorKey;
/** Busca uma cor da paleta pela chave; retorna undefined se não existir. */
export declare function colorByKey(key: string | null | undefined): PaletteColor | undefined;
/** Verdadeiro se a chave pertence à paleta. */
export declare function isColorKey(key: string | null | undefined): key is ColorKey;
/** Hex da cor (com fallback seguro) — usado no preview, no PDF e no e-mail. */
export declare function colorHex(key: string | null | undefined, fallback?: string): string;
/** Label amigável da cor (ex.: "Dourado"); devolve a própria chave se desconhecida. */
export declare function colorLabel(key: string | null | undefined): string;
//# sourceMappingURL=palette.d.ts.map