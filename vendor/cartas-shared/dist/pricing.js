"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BULK_DISCOUNTS = exports.CREDIT_PACKS = exports.INVITATION_PRICES = exports.LETTER_PRICES = void 0;
exports.bulkDiscountForQuantity = bulkDiscountForQuantity;
exports.priceForQuantity = priceForQuantity;
exports.effectiveUnitPrice = effectiveUnitPrice;
exports.bestCreditPackForQuantity = bestCreditPackForQuantity;
/**
 * Preços base por modo de entrega (em centavos).
 * - digital: R$ 4,90
 * - printed: R$ 14,90
 * - manual: R$ 29,90 (retirada/entrega própria costuma ter custo logístico maior)
 */
exports.LETTER_PRICES = {
    digital: 490,
    printed: 1490,
    manual: 2990,
};
/**
 * Preços padrão do convite por modo de entrega (em centavos).
 * Começam iguais aos da carta; o admin pode ajustar em TenantSettings
 * (invitationPrices) sem afetar os pedidos já feitos.
 */
exports.INVITATION_PRICES = { ...exports.LETTER_PRICES };
/**
 * Pacotes de créditos pré-pagos (em centavos).
 * - 10 cartas por R$ 39,00 (R$ 3,90/carta)
 * - 50 cartas por R$ 149,00 (R$ 2,98/carta)
 * - 100 cartas por R$ 249,00 (R$ 2,49/carta)
 */
exports.CREDIT_PACKS = [
    { id: 'pack-10', name: '10 cartas', credits: 10, priceCents: 3900 },
    { id: 'pack-50', name: '50 cartas', credits: 50, priceCents: 14900 },
    { id: 'pack-100', name: '100 cartas', credits: 100, priceCents: 24900 },
];
exports.BULK_DISCOUNTS = [
    { minQty: 1, maxQty: 99, discount: 0 },
    { minQty: 100, maxQty: 499, discount: 0.15 },
    { minQty: 500, maxQty: 999, discount: 0.25 },
    { minQty: 1000, maxQty: null, discount: 0.35 },
];
/**
 * Retorna a fração de desconto (0 a 0.35) para uma dada quantidade.
 */
function bulkDiscountForQuantity(qty) {
    if (qty < 1)
        return 0;
    const tier = exports.BULK_DISCOUNTS.find((t) => qty >= t.minQty && (t.maxQty === null || qty <= t.maxQty));
    return tier?.discount ?? 0;
}
/**
 * Calcula o preço total (em centavos) para uma quantidade aplicando desconto por volume.
 * Arredonda para o centavo mais próximo (Math.round).
 */
function priceForQuantity(unitPriceCents, qty) {
    if (qty < 1)
        return 0;
    const discount = bulkDiscountForQuantity(qty);
    const discountedUnit = unitPriceCents * (1 - discount);
    return Math.round(discountedUnit * qty);
}
/**
 * Calcula o preço unitário efetivo (em centavos) após desconto por volume.
 * Útil para exibir "preço unitário a partir de X" no carrinho.
 */
function effectiveUnitPrice(unitPriceCents, qty) {
    if (qty < 1)
        return unitPriceCents;
    const discount = bulkDiscountForQuantity(qty);
    return Math.round(unitPriceCents * (1 - discount));
}
/**
 * Retorna o pacote de créditos com melhor custo por crédito para uma quantidade desejada.
 * Se nenhum pacote cobrir exatamente, retorna o menor pacote que atenda ou o maior disponível.
 */
function bestCreditPackForQuantity(desiredCredits) {
    if (desiredCredits <= 0)
        return null;
    const suitable = exports.CREDIT_PACKS.filter((p) => p.credits >= desiredCredits);
    if (suitable.length > 0) {
        // Menor pacote que atende a demanda
        return suitable.reduce((a, b) => (a.credits < b.credits ? a : b));
    }
    // Nenhum pacote individual cobre → retorna o maior (cliente compra múltiplos)
    return exports.CREDIT_PACKS[exports.CREDIT_PACKS.length - 1] ?? null;
}
