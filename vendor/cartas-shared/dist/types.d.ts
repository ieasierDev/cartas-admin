/**
 * Identificador único universal (UUID v4) representado como string.
 */
export type UUID = string & {
    readonly __brand: unique symbol;
};
/**
 * Tenant (empresa/cliente da plataforma).
 */
export interface Tenant {
    id: UUID;
    name: string;
    slug: string;
    createdAt: Date;
}
/**
 * Papéis de usuário dentro de um tenant.
 * - customer: cliente final que escreve e envia cartas
 * - operator: operador da empresa (produção, suporte)
 * - admin: administrador da empresa (gestão de usuários, configurações)
 * Observação: admin da holding (super-admin) fica para a v2.
 */
export type Role = 'customer' | 'operator' | 'admin';
/**
 * Usuário do sistema.
 */
export interface User {
    id: UUID;
    tenantId: UUID;
    email: string;
    name: string;
    role: Role;
    mustChangePassword: boolean;
    createdAt: Date;
}
/**
 * Modos de escrita da carta.
 * - ai: escrita 100% por IA
 * - hybrid: IA + edição humana
 * - authorial: escrita 100% humana (autor)
 */
export type WritingMode = 'ai' | 'hybrid' | 'authorial';
/**
 * Modos de entrega da carta.
 * - digital: PDF/e-mail
 * - printed: impressa e enviada pelos Correios
 * - manual: retirada presencial ou entrega própria
 */
export type DeliveryMode = 'digital' | 'printed' | 'manual';
/**
 * Sentimentos disponíveis — cada um mapeia para uma cor de cartão.
 */
export type Sentiment = 'amor' | 'carinho' | 'alegria' | 'calma' | 'esperanca' | 'paz' | 'luto' | 'entusiasmo' | 'admiracao' | 'aconchego';
/**
 * Cores de cartão disponíveis (10 cores fixas do plano).
 */
export type CardColor = 'vermelho' | 'rosa' | 'amarelo' | 'azul' | 'verde' | 'branco' | 'preto' | 'laranja' | 'roxo' | 'kraft';
/**
 * Chaves da paleta curada de cores da correspondência (palette.ts):
 * as 10 cores de sentimento + cores neutras para envelope/convites.
 * A cor do cartão e a cor do envelope são escolhas independentes.
 */
export type ColorKey = CardColor | 'marfim' | 'bege' | 'cinza' | 'dourado' | 'prateado' | 'vinho';
/**
 * Fontes curadas para o texto da carta/convite (fonts.ts).
 * No modo autoral a escolha é restrita a 'bastao' e 'cursiva'
 * (AUTHORIAL_FONT_KEYS em fonts.ts); IA e híbrido aceitam todas.
 */
export type FontKey = 'classica' | 'elegante' | 'manuscrita' | 'moderna' | 'maquina' | 'bastao' | 'cursiva';
/**
 * Tipo de correspondência.
 * - letter: carta
 * - invitation: convite de evento (com dados do evento e RSVP público)
 */
export type LetterKind = 'letter' | 'invitation';
/**
 * Cartão (modelo de papel/cor) disponível para o tenant.
 */
export interface Card {
    id: UUID;
    tenantId: UUID;
    name: string;
    color: CardColor;
    sentiment: Sentiment;
    occasion: string;
    priceCents: number;
    imageUrl?: string;
    isActive: boolean;
}
/**
 * Selo (adesivo/decalque) opcional para o envelope.
 */
export interface Stamp {
    id: UUID;
    tenantId: UUID;
    name: string;
    theme: string;
    imageUrl?: string;
    priceCents: number;
    isActive: boolean;
}
/**
 * Status de uma carta no fluxo de produção/entrega.
 */
export type LetterStatus = 'draft' | 'ready' | 'paid' | 'in_production' | 'sent' | 'delivered' | 'cancelled';
/**
 * Carta (entidade central do domínio). Também representa o convite quando
 * kind === 'invitation': mesmo fluxo (rascunho → checkout → produção/envio),
 * com os campos do evento e o token público de RSVP preenchidos.
 */
export interface Letter {
    id: UUID;
    tenantId: UUID;
    userId: UUID;
    /** Tipo de correspondência: carta ou convite. */
    kind: LetterKind;
    title: string;
    theme: string;
    recipientName: string;
    recipientRelation: string;
    sentiment: Sentiment;
    tone: string;
    writingMode: WritingMode;
    deliveryMode: DeliveryMode;
    cardId: UUID;
    stampId?: UUID;
    /** Cor do cartão escolhida (chave da paleta); parte da cor do cartão do catálogo. */
    cardColor?: ColorKey | null;
    /** Cor do envelope escolhida (chave da paleta), independente da do cartão. */
    envelopeColor?: ColorKey | null;
    /** Fonte escolhida para o texto (chave de fonts.ts). */
    fontFamily?: FontKey | null;
    content: string;
    /** Intervalos [start, end) do conteúdo gerados por IA (para modo hybrid). */
    aiGeneratedParts?: Array<{
        start: number;
        end: number;
    }>;
    /** Verdadeiro quando a carta é anônima para o destinatário (§3.2.1). */
    isAnonymous: boolean;
    /** Nome do remetente como aparece na carta; nulo quando anônima. */
    senderName?: string | null;
    /** Título do evento (ex.: "Casamento de Ana e Bruno"). */
    eventTitle?: string | null;
    /** Data/hora do evento. */
    eventDate?: Date | null;
    /** Local do evento. */
    eventLocation?: string | null;
    /** Anfitrião(ões) do evento. */
    eventHosts?: string | null;
    /** Token público não adivinhável do link de RSVP (/convite/:token). */
    rsvpToken?: string | null;
    /** Quantidade de confirmações recebidas (preenchido nas listagens). */
    rsvpCount?: number;
    status: LetterStatus;
    scheduledFor?: Date;
    createdAt: Date;
    updatedAt: Date;
}
/**
 * Confirmação de presença (RSVP) de um convidado, registrada pelo link público.
 */
export interface Rsvp {
    id: UUID;
    tenantId: UUID;
    letterId: UUID;
    /** Convidado da lista ligado a esta confirmação (link individual), se houver. */
    guestId?: UUID | null;
    guestName: string;
    attending: boolean;
    /** Número de acompanhantes (além do próprio convidado). */
    companions: number;
    message?: string | null;
    createdAt: Date;
}
/**
 * Status de um convidado na lista do convite.
 * - pending: ainda não respondeu
 * - confirmed: confirmou presença
 * - declined: avisou que não vai
 */
export type GuestStatus = 'pending' | 'confirmed' | 'declined';
/**
 * Convidado da lista de um convite (importado por arquivo/texto colado ou
 * adicionado manualmente). Cada convidado tem um token próprio para o link
 * individual de RSVP (/convite/:token?convidado=:guestToken).
 */
export interface InvitationGuest {
    id: UUID;
    tenantId: UUID;
    letterId: UUID;
    name: string;
    email?: string | null;
    phone?: string | null;
    /** Quantos acompanhantes este convidado pode levar (além dele). */
    companionsAllowed: number;
    status: GuestStatus;
    /** Acompanhantes confirmados na resposta (0 enquanto pendente/recusado). */
    companions: number;
    message?: string | null;
    /** Token não adivinhável do link individual de RSVP. */
    token: string;
    /** Quando o convidado respondeu (nulo enquanto pendente). */
    respondedAt?: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
/** Erro de uma linha na importação da lista de convidados. */
export interface GuestImportError {
    /** Linha do arquivo/texto (1-based). */
    line: number;
    reason: string;
}
/**
 * Resumo da importação da lista de convidados (sucesso parcial permitido):
 * quantos entraram, quantos foram ignorados (duplicados) e os erros por linha.
 */
export interface GuestImportResult {
    imported: number;
    skipped: number;
    errors: GuestImportError[];
}
/** Contadores da lista de convidados de um convite. */
export interface GuestSummary {
    total: number;
    confirmed: number;
    declined: number;
    pending: number;
}
/**
 * Visão pública do convite (página /convite/:token): só o que o convidado
 * pode ver. O remetente só aparece se o convite não for anônimo.
 */
export interface PublicInvitation {
    title: string;
    content: string;
    recipientName: string;
    eventTitle: string;
    eventDate: Date;
    eventLocation: string;
    eventHosts: string;
    senderName: string | null;
    cardColor: ColorKey | null;
    envelopeColor: ColorKey | null;
    fontFamily: FontKey | null;
    status: LetterStatus;
    /**
     * Convidado identificado pelo link individual (?convidado=:guestToken):
     * pré-preenche o formulário. Nulo no link genérico ou token inválido.
     */
    guest?: {
        name: string;
        companionsAllowed: number;
        status: GuestStatus;
    } | null;
}
/**
 * Status de um pedido (order).
 */
export type OrderStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'cancelled';
/**
 * Tipo de item em um pedido.
 */
export type OrderItemType = 'letter' | 'product';
/**
 * Item de pedido.
 */
export interface OrderItem {
    type: OrderItemType;
    refId: UUID;
    name: string;
    quantity: number;
    unitPriceCents: number;
}
/**
 * Pedido (agrupa cartas e/ou produtos).
 */
export interface Order {
    id: UUID;
    tenantId: UUID;
    userId: UUID;
    items: OrderItem[];
    totalCents: number;
    status: OrderStatus;
    stripeSessionId?: string;
    stripePaymentIntentId?: string;
    createdAt: Date;
}
/**
 * Categorias de produtos físicos.
 */
export type ProductCategory = 'organizador' | 'caixa_correio' | 'papelaria' | 'album' | 'selo' | 'outros';
/**
 * Produto físico (estoque, venda avulsa).
 */
export interface Product {
    id: UUID;
    tenantId: UUID;
    name: string;
    description: string;
    priceCents: number;
    stock: number;
    minStock: number;
    imageUrl?: string;
    category: ProductCategory;
    isActive: boolean;
}
/**
 * Post do blog (marketing/conteúdo).
 */
export interface BlogPost {
    id: UUID;
    tenantId: UUID;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    coverImageUrl?: string;
    published: boolean;
    publishedAt?: Date;
    createdAt: Date;
}
/**
 * Pacote de créditos (cartas pré-pagas).
 */
export interface CreditPack {
    id: UUID;
    name: string;
    credits: number;
    priceCents: number;
}
/**
 * Job de produção (impressão, envelopamento, postagem).
 */
export type ProductionJobStatus = 'queued' | 'processing' | 'done' | 'failed';
export interface ProductionJob {
    id: UUID;
    tenantId: UUID;
    letterId: UUID;
    mode: DeliveryMode;
    status: ProductionJobStatus;
    attempts: number;
    error?: string;
    createdAt: Date;
}
/**
 * Endereço postal.
 */
export interface Address {
    street: string;
    number: string;
    complement?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}
/**
 * Resposta paginada genérica.
 */
export interface Paginated<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}
/**
 * Erro padronizado de API.
 */
export interface ApiError {
    message: string;
    code?: string;
}
/**
 * Tipos inferidos dos schemas Zod — definidos e exportados em schemas.ts
 * (não duplicar aqui: index.ts re-exporta ambos os módulos).
 */
//# sourceMappingURL=types.d.ts.map