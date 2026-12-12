"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.loginSchema = exports.registerSchema = exports.blogPostCreateSchema = exports.productCreateSchema = exports.orderCreateSchema = exports.guestImportTextSchema = exports.guestCreateSchema = exports.rsvpCreateSchema = exports.letterUpdateSchema = exports.letterCreateSchema = void 0;
const zod_1 = require("zod");
const palette_1 = require("./palette");
const fonts_1 = require("./fonts");
/**
 * Schema base da correspondência (carta ou convite).
 * Campos obrigatórios: title, theme, recipientName, recipientRelation, sentiment, tone,
 * writingMode, deliveryMode, cardId.
 * Opcionais: kind (padrão 'letter'), stampId, content, scheduledFor, address
 * (obrigatório se deliveryMode === 'printed' ou 'manual'), cardColor,
 * envelopeColor, fontFamily e os campos do evento (obrigatórios no convite,
 * validados no letterCreateSchema).
 */
const letterBaseSchema = zod_1.z.object({
    /** Tipo de correspondência: carta (padrão) ou convite de evento. */
    kind: zod_1.z.enum(['letter', 'invitation']).default('letter'),
    title: zod_1.z.string().min(1, 'Título é obrigatório').max(120),
    theme: zod_1.z.string().min(1, 'Tema é obrigatório').max(200),
    recipientName: zod_1.z.string().min(1, 'Nome do destinatário é obrigatório').max(100),
    recipientRelation: zod_1.z.string().min(1, 'Relação é obrigatória').max(100),
    sentiment: zod_1.z.enum([
        'amor',
        'carinho',
        'alegria',
        'calma',
        'esperanca',
        'paz',
        'luto',
        'entusiasmo',
        'admiracao',
        'aconchego',
    ]),
    tone: zod_1.z.string().min(1, 'Tom é obrigatório').max(500),
    writingMode: zod_1.z.enum(['ai', 'hybrid', 'authorial']),
    deliveryMode: zod_1.z.enum(['digital', 'printed', 'manual']),
    cardId: zod_1.z.string().uuid('cardId deve ser UUID válido'),
    stampId: zod_1.z.string().uuid().optional(),
    /**
     * Acabamento escolhido pelo cliente (independente do catálogo):
     * cor do cartão, cor do envelope e fonte do texto. Quando ausentes, a API
     * usa a cor do cartão do catálogo, marfim no envelope e a fonte clássica.
     */
    cardColor: zod_1.z.enum(palette_1.COLOR_KEYS).optional().nullable(),
    envelopeColor: zod_1.z.enum(palette_1.COLOR_KEYS).optional().nullable(),
    fontFamily: zod_1.z.enum(fonts_1.FONT_KEYS).optional().nullable(),
    /** Dados do evento (convite): obrigatórios quando kind === 'invitation'. */
    eventTitle: zod_1.z.string().min(1).max(160).optional().nullable(),
    eventDate: zod_1.z.coerce.date().optional().nullable(),
    eventLocation: zod_1.z.string().min(1).max(200).optional().nullable(),
    eventHosts: zod_1.z.string().min(1).max(200).optional().nullable(),
    /**
     * Identidade do remetente (§3.2.1 do plano): por carta.
     * isAnonymous=false (padrão) → o nome do remetente aparece no cartão, envelope e e-mail.
     * isAnonymous=true → o destinatário não vê quem enviou; senderName fica nulo.
     * O remetente real fica registrado internamente e visível só para a equipe/admin.
     */
    isAnonymous: zod_1.z.boolean().default(false),
    senderName: zod_1.z.string().min(1).max(100).optional().nullable(),
    content: zod_1.z.string().optional(),
    scheduledFor: zod_1.z.coerce.date().optional(),
    address: zod_1.z
        .object({
        street: zod_1.z.string().min(1),
        number: zod_1.z.string().min(1),
        complement: zod_1.z.string().optional(),
        city: zod_1.z.string().min(1),
        state: zod_1.z.string().length(2, 'Estado deve ter 2 letras (UF)'),
        zipCode: zod_1.z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido (formato 00000-000)'),
        country: zod_1.z.string().default('Brasil'),
    })
        .optional(),
});
/**
 * Schema para criação de carta ou convite. No convite, os dados do evento
 * (título, data/hora, local e anfitriões) são obrigatórios. No modo autoral
 * a fonte é restrita a Bastão ou Cursiva (sem escolha, a API usa Cursiva).
 */
exports.letterCreateSchema = letterBaseSchema.superRefine((data, ctx) => {
    if (data.writingMode === 'authorial' &&
        data.fontFamily &&
        !fonts_1.AUTHORIAL_FONT_KEYS.includes(data.fontFamily)) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            path: ['fontFamily'],
            message: 'No modo autoral, a fonte deve ser Bastão ou Cursiva.',
        });
    }
    if (data.kind !== 'invitation')
        return;
    if (!data.eventTitle?.trim()) {
        ctx.addIssue({ code: zod_1.z.ZodIssueCode.custom, path: ['eventTitle'], message: 'Título do evento é obrigatório no convite' });
    }
    if (!data.eventDate) {
        ctx.addIssue({ code: zod_1.z.ZodIssueCode.custom, path: ['eventDate'], message: 'Data e hora do evento são obrigatórias no convite' });
    }
    if (!data.eventLocation?.trim()) {
        ctx.addIssue({ code: zod_1.z.ZodIssueCode.custom, path: ['eventLocation'], message: 'Local do evento é obrigatório no convite' });
    }
    if (!data.eventHosts?.trim()) {
        ctx.addIssue({ code: zod_1.z.ZodIssueCode.custom, path: ['eventHosts'], message: 'Anfitrião(ões) é obrigatório no convite' });
    }
});
/**
 * Schema para atualização parcial de carta/convite (todos os campos opcionais).
 */
exports.letterUpdateSchema = letterBaseSchema.partial();
/**
 * Schema da confirmação de presença (RSVP) pelo link público do convite.
 * guestToken (opcional) identifica o convidado da lista no link individual;
 * token inválido é tratado como link genérico, sem erro.
 */
exports.rsvpCreateSchema = zod_1.z.object({
    guestName: zod_1.z.string().min(1, 'Nome é obrigatório').max(100),
    attending: zod_1.z.boolean(),
    companions: zod_1.z.number().int().min(0).max(20).default(0),
    message: zod_1.z.string().max(500).optional().nullable(),
    guestToken: zod_1.z.string().max(128).optional().nullable(),
});
/**
 * Schema para adicionar um convidado manualmente à lista do convite.
 */
exports.guestCreateSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres').max(120),
    email: zod_1.z.string().trim().email('E-mail inválido').max(160).optional().nullable(),
    phone: zod_1.z.string().trim().min(8, 'Telefone inválido').max(30).optional().nullable(),
    companionsAllowed: zod_1.z.number().int().min(0).max(20).default(0),
});
/**
 * Schema da importação de convidados por texto colado (um por linha).
 * A importação por arquivo (.csv/.txt/.xlsx) usa multipart no mesmo endpoint.
 */
exports.guestImportTextSchema = zod_1.z.object({
    text: zod_1.z.string().min(1, 'Cole a lista de convidados.').max(200_000),
});
/**
 * Schema para item de pedido (carta ou produto).
 */
const orderItemSchema = zod_1.z.object({
    type: zod_1.z.enum(['letter', 'product']),
    refId: zod_1.z.string().uuid('refId deve ser UUID válido'),
    quantity: zod_1.z.number().int().positive('Quantidade deve ser positiva'),
});
/**
 * Schema para criação de pedido.
 * items: array de itens (carta ou produto).
 * deliveryAddress: obrigatório se houver item com deliveryMode printed/manual.
 */
exports.orderCreateSchema = zod_1.z.object({
    items: zod_1.z.array(orderItemSchema).min(1, 'Pedido deve ter pelo menos 1 item'),
    deliveryAddress: zod_1.z
        .object({
        street: zod_1.z.string().min(1),
        number: zod_1.z.string().min(1),
        complement: zod_1.z.string().optional(),
        city: zod_1.z.string().min(1),
        state: zod_1.z.string().length(2),
        zipCode: zod_1.z.string().regex(/^\d{5}-?\d{3}$/),
        country: zod_1.z.string().default('Brasil'),
    })
        .optional(),
});
/**
 * Schema para criação de produto físico.
 */
exports.productCreateSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(120),
    description: zod_1.z.string().min(1).max(2000),
    priceCents: zod_1.z.number().int().nonnegative(),
    stock: zod_1.z.number().int().nonnegative(),
    minStock: zod_1.z.number().int().nonnegative(),
    imageUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    category: zod_1.z.enum([
        'organizador',
        'caixa_correio',
        'papelaria',
        'album',
        'selo',
        'outros',
    ]),
    isActive: zod_1.z.boolean().default(true),
});
/**
 * Schema para criação de post do blog.
 */
exports.blogPostCreateSchema = zod_1.z.object({
    slug: zod_1.z.string().min(1).max(180).regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
    title: zod_1.z.string().min(1).max(200),
    excerpt: zod_1.z.string().min(1).max(300),
    content: zod_1.z.string().min(1),
    coverImageUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    published: zod_1.z.boolean().default(false),
});
/**
 * Schema de registro de usuário.
 */
exports.registerSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Nome é obrigatório').max(100),
    email: zod_1.z.string().email('E-mail inválido'),
    password: zod_1.z.string().min(8, 'Senha deve ter no mínimo 8 caracteres').max(128),
});
/**
 * Schema de login.
 */
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email('E-mail inválido'),
    password: zod_1.z.string().min(1, 'Senha é obrigatória'),
});
/**
 * Schema de troca de senha (usuário logado).
 */
exports.changePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1, 'Senha atual é obrigatória'),
    newPassword: zod_1.z.string().min(8, 'Nova senha deve ter no mínimo 8 caracteres').max(128),
});
