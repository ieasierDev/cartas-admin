import type { CardColor, Sentiment } from './types';
/**
 * Mapeamento canônico: cada cor de cartão → sentimento principal, label amigável,
 * ocasiões sugeridas e código hexadecimal para UI.
 */
export declare const COLOR_SENTIMENT_MAP: Record<CardColor, {
    sentiment: Sentiment;
    label: string;
    occasions: string[];
    hex: string;
}>;
/**
 * Retorna a cor de cartão recomendada para um dado sentimento.
 * Como o mapeamento é 1:1, é uma busca direta.
 */
export declare function suggestColorForSentiment(sentiment: Sentiment): CardColor;
/**
 * Retorna o label amigável (ex.: "Vermelho — Amor") para um sentimento.
 */
export declare function sentimentLabel(sentiment: Sentiment): string;
/**
 * Retorna o código hex da cor para um sentimento.
 */
export declare function sentimentHex(sentiment: Sentiment): string;
/**
 * Retorna as ocasiões sugeridas para um sentimento.
 */
export declare function sentimentOccasions(sentiment: Sentiment): string[];
//# sourceMappingURL=colors.d.ts.map