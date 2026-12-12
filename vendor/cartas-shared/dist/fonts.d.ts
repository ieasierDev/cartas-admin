import type { FontKey, WritingMode } from './types';
/**
 * Fontes curadas para o texto da carta/convite.
 *
 * - `cssFamily`: pilha de fontes do sistema usada no preview do editor, na
 *   página pública do convite (RSVP) e no e-mail. Sem webfont externa: o
 *   preview não depende de CDN e funciona offline.
 * - `pdfFont` / `pdfFontBold` / `pdfFontItalic`: nomes das fontes padrão do
 *   pdf-lib (StandardFonts) usadas na produção. Limitação conhecida: o PDF
 *   usa a fonte padrão mais próxima (Times/Helvetica/Courier), não a fonte
 *   exata do preview — embutir fontes abertas fica como evolução futura.
 *
 * A escolha é persistida como a chave (string), então a lista pode crescer
 * sem migração de banco.
 */
export interface FontOption {
    key: FontKey;
    label: string;
    description: string;
    cssFamily: string;
    pdfFont: string;
    pdfFontBold: string;
    pdfFontItalic: string;
}
export declare const FONT_OPTIONS: FontOption[];
/** Chaves válidas de fonte (para validação zod e seletores). */
export declare const FONT_KEYS: [FontKey, ...FontKey[]];
/** Fonte padrão quando o cliente não escolhe. */
export declare const DEFAULT_FONT: FontKey;
/**
 * Fontes permitidas no modo autoral: só Bastão (letra de forma) ou Cursiva
 * (letra manuscrita). Nos modos IA e híbrido valem todas as fontes curadas.
 */
export declare const AUTHORIAL_FONT_KEYS: FontKey[];
/** Fonte padrão do modo autoral quando o cliente não escolhe. */
export declare const DEFAULT_AUTHORIAL_FONT: FontKey;
/** Opções de fonte disponíveis para um modo de escrita. */
export declare function fontOptionsForWritingMode(mode: WritingMode): FontOption[];
/** Verdadeiro se a fonte pode ser usada no modo de escrita. */
export declare function isFontAllowedForWritingMode(mode: WritingMode, key: string | null | undefined): boolean;
/**
 * Fonte efetiva ao trocar de modo: no autoral, fonte fora de Bastão/Cursiva
 * vira Cursiva; nos demais modos a fonte atual é mantida.
 */
export declare function fontForWritingMode(mode: WritingMode, current: FontKey): FontKey;
/** Busca uma fonte pela chave; retorna undefined se não existir. */
export declare function fontByKey(key: string | null | undefined): FontOption | undefined;
/** Verdadeiro se a chave pertence à lista de fontes. */
export declare function isFontKey(key: string | null | undefined): key is FontKey;
/** Pilha CSS da fonte (com fallback para a clássica). */
export declare function fontCssFamily(key: string | null | undefined): string;
/** Label amigável da fonte (ex.: "Manuscrita"). */
export declare function fontLabel(key: string | null | undefined): string;
//# sourceMappingURL=fonts.d.ts.map