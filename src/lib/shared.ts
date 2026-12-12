// Re-exporta os valores de runtime do `cartas-shared` via namespace import.
//
// O `cartas-shared` agora tem build dual (CJS em `dist/`, ESM em
// `dist-esm/`, com `exports` mapeando `import`→ESM e `require`→CJS), então
// o Vite resolve o ESM e o bundle não contém `require` — foi isso que
// corrigiu a tela branca do admin (o bundle antigo, só-CJS, deixava
// `require("./types")` etc. no código do navegador). O import por namespace
// (`import * as`) é mantido por simplicidade. Os TIPOS continuam sendo
// importados direto de 'cartas-shared' (apagados em compilação, sem problema).
import * as shared from 'cartas-shared';

export const loginSchema = shared.loginSchema;
export const changePasswordSchema = shared.changePasswordSchema;
export const registerSchema = shared.registerSchema;
export const letterCreateSchema = shared.letterCreateSchema;
export const letterUpdateSchema = shared.letterUpdateSchema;
export const orderCreateSchema = shared.orderCreateSchema;
export const productCreateSchema = shared.productCreateSchema;
export const blogPostCreateSchema = shared.blogPostCreateSchema;
export const COLOR_SENTIMENT_MAP = shared.COLOR_SENTIMENT_MAP;
export const suggestColorForSentiment = shared.suggestColorForSentiment;
export const sentimentLabel = shared.sentimentLabel;
export const COLOR_PALETTE = shared.COLOR_PALETTE;
export const colorByKey = shared.colorByKey;
export const colorHex = shared.colorHex;
export const colorLabel = shared.colorLabel;
export const FONT_OPTIONS = shared.FONT_OPTIONS;
export const fontByKey = shared.fontByKey;
export const fontLabel = shared.fontLabel;
export const LETTER_PRICES = shared.LETTER_PRICES;
export const INVITATION_PRICES = shared.INVITATION_PRICES;
export const CREDIT_PACKS = shared.CREDIT_PACKS;
export const BULK_DISCOUNTS = shared.BULK_DISCOUNTS;
export const bulkDiscountForQuantity = shared.bulkDiscountForQuantity;
export const priceForQuantity = shared.priceForQuantity;
