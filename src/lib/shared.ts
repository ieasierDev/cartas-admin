// Re-exporta os valores de runtime do `cartas-shared` via namespace import.
//
// Motivo: o dist do cartas-shared é CommonJS e usa o helper `__exportStar`
// do TypeScript para re-exportar os módulos; o Rollup (vite build) não
// consegue resolver named imports (`import { loginSchema } from
// 'cartas-shared'`) a partir dele e falha com "is not exported". O import
// por namespace (`import * as`) funciona, porque o objeto de exports do
// CJS é usado inteiro em runtime. Os TIPOS continuam sendo importados
// direto de 'cartas-shared' (apagados em compilação, sem problema).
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
export const LETTER_PRICES = shared.LETTER_PRICES;
export const CREDIT_PACKS = shared.CREDIT_PACKS;
export const BULK_DISCOUNTS = shared.BULK_DISCOUNTS;
export const bulkDiscountForQuantity = shared.bulkDiscountForQuantity;
export const priceForQuantity = shared.priceForQuantity;
