"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.COLOR_SENTIMENT_MAP = void 0;
exports.suggestColorForSentiment = suggestColorForSentiment;
exports.sentimentLabel = sentimentLabel;
exports.sentimentHex = sentimentHex;
exports.sentimentOccasions = sentimentOccasions;
/**
 * Mapeamento canônico: cada cor de cartão → sentimento principal, label amigável,
 * ocasiões sugeridas e código hexadecimal para UI.
 */
exports.COLOR_SENTIMENT_MAP = {
    vermelho: {
        sentiment: 'amor',
        label: 'Vermelho — Amor',
        occasions: ['Dia dos Namorados', 'Aniversário de casamento', 'Declaração de amor'],
        hex: '#C41E3A',
    },
    rosa: {
        sentiment: 'carinho',
        label: 'Rosa — Carinho',
        occasions: ['Dia das Mães', 'Aniversário de amiga', 'Agradecimento carinhoso'],
        hex: '#E8A8C8',
    },
    amarelo: {
        sentiment: 'alegria',
        label: 'Amarelo — Alegria',
        occasions: ['Conquista', 'Formatura', 'Boas notícias', 'Aniversário infantil'],
        hex: '#F5C000',
    },
    azul: {
        sentiment: 'calma',
        label: 'Azul — Calma',
        occasions: ['Apoio em momento difícil', 'Recuperação', 'Meditação', 'Despedida serena'],
        hex: '#2E86C1',
    },
    verde: {
        sentiment: 'esperanca',
        label: 'Verde — Esperança',
        occasions: ['Início de tratamento', 'Novo emprego', 'Mudança de vida', 'Ano novo'],
        hex: '#27AE60',
    },
    branco: {
        sentiment: 'paz',
        label: 'Branco — Paz',
        occasions: ['Condolências', 'Despedida', 'Reconciliação', 'Ano novo'],
        hex: '#F8F9FA',
    },
    preto: {
        sentiment: 'luto',
        label: 'Preto — Luto',
        occasions: ['Falecimento', 'Pêsames', 'Homenagem póstuma'],
        hex: '#1A1A2E',
    },
    laranja: {
        sentiment: 'entusiasmo',
        label: 'Laranja — Entusiasmo',
        occasions: ['Conquista esportiva', 'Início de projeto', 'Vitória', 'Motivação'],
        hex: '#E67E22',
    },
    roxo: {
        sentiment: 'admiracao',
        label: 'Roxo — Admiração',
        occasions: ['Homenagem a mentor', 'Reconhecimento profissional', 'Inspiração'],
        hex: '#8E44AD',
    },
    kraft: {
        sentiment: 'aconchego',
        label: 'Kraft — Aconchego',
        occasions: ['Carta para avós', 'Memórias de infância', 'Nostalgia', 'Agradecimento simples'],
        hex: '#C19A6B',
    },
};
/**
 * Retorna a cor de cartão recomendada para um dado sentimento.
 * Como o mapeamento é 1:1, é uma busca direta.
 */
function suggestColorForSentiment(sentiment) {
    const entry = Object.entries(exports.COLOR_SENTIMENT_MAP).find(([, value]) => value.sentiment === sentiment);
    if (!entry) {
        // Fallback seguro (não deve ocorrer com tipos corretos)
        return 'branco';
    }
    return entry[0];
}
/**
 * Retorna o label amigável (ex.: "Vermelho — Amor") para um sentimento.
 */
function sentimentLabel(sentiment) {
    const color = suggestColorForSentiment(sentiment);
    return exports.COLOR_SENTIMENT_MAP[color].label;
}
/**
 * Retorna o código hex da cor para um sentimento.
 */
function sentimentHex(sentiment) {
    const color = suggestColorForSentiment(sentiment);
    return exports.COLOR_SENTIMENT_MAP[color].hex;
}
/**
 * Retorna as ocasiões sugeridas para um sentimento.
 */
function sentimentOccasions(sentiment) {
    const color = suggestColorForSentiment(sentiment);
    return exports.COLOR_SENTIMENT_MAP[color].occasions;
}
