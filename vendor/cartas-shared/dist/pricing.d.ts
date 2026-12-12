import type { DeliveryMode, CreditPack } from './types';
/**
 * Preços base por modo de entrega (em centavos).
 * - digital: R$ 4,90
 * - printed: R$ 14,90
 * - manual: R$ 29,90 (retirada/entrega própria costuma ter custo logístico maior)
 */
export declare const LETTER_PRICES: Record<DeliveryMode, number>;
/**
 * Preços padrão do convite por modo de entrega (em centavos).
 * Começam iguais aos da carta; o admin pode ajustar em TenantSettings
 * (invitationPrices) sem afetar os pedidos já feitos.
 */
export declare const INVITATION_PRICES: Record<DeliveryMode, number>;
/**
 * Pacotes de créditos pré-pagos (em centavos).
 * - 10 cartas por R$ 39,00 (R$ 3,90/carta)
 * - 50 cartas por R$ 149,00 (R$ 2,98/carta)
 * - 100 cartas por R$ 249,00 (R$ 2,49/carta)
 */
export declare const CREDIT_PACKS: CreditPack[];
/**
 * Faixas de desconto por volume (quantity breaks).
 * Aplicável a pedidos de múltiplas unidades do mesmo item (cartas ou produtos).
 */
export interface BulkDiscountTier {
    minQty: number;
    maxQty: number | null;
    discount: number;
}
export declare const BULK_DISCOUNTS: BulkDiscountTier[];
/**
 * Retorna a fração de desconto (0 a 0.35) para uma dada quantidade.
 */
export declare function bulkDiscountForQuantity(qty: number): number;
/**
 * Calcula o preço total (em centavos) para uma quantidade aplicando desconto por volume.
 * Arredonda para o centavo mais próximo (Math.round).
 */
export declare function priceForQuantity(unitPriceCents: number, qty: number): number;
/**
 * Calcula o preço unitário efetivo (em centavos) após desconto por volume.
 * Útil para exibir "preço unitário a partir de X" no carrinho.
 */
export declare function effectiveUnitPrice(unitPriceCents: number, qty: number): number;
/**
 * Retorna o pacote de créditos com melhor custo por crédito para uma quantidade desejada.
 * Se nenhum pacote cobrir exatamente, retorna o menor pacote que atenda ou o maior disponível.
 */
export declare function bestCreditPackForQuantity(desiredCredits: number): CreditPack | null;
//# sourceMappingURL=pricing.d.ts.map