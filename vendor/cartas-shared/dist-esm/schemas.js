import { z } from 'zod';
import { COLOR_KEYS } from './palette';
import { FONT_KEYS, AUTHORIAL_FONT_KEYS } from './fonts';
/**
 * Schema base da correspondência (carta ou convite).
 * Campos obrigatórios: title, theme, recipientName, recipientRelation, sentiment, tone,
 * writingMode, deliveryMode, cardId.
 * Opcionais: kind (padrão 'letter'), stampId, content, scheduledFor, address
 * (obrigatório se deliveryMode === 'printed' ou 'manual'), cardColor,
 * envelopeColor, fontFamily e os campos do evento (obrigatórios no convite,
 * validados no letterCreateSchema).
 */
const letterBaseSchema = z.object({
    /** Tipo de correspondência: carta (padrão) ou convite de evento. */
    kind: z.enum(['letter', 'invitation']).default('letter'),
    title: z.string().min(1, 'Título é obrigatório').max(120),
    theme: z.string().min(1, 'Tema é obrigatório').max(200),
    recipientName: z.string().min(1, 'Nome do destinatário é obrigatório').max(100),
    recipientRelation: z.string().min(1, 'Relação é obrigatória').max(100),
    sentiment: z.enum([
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
    tone: z.string().min(1, 'Tom é obrigatório').max(500),
    writingMode: z.enum(['ai', 'hybrid', 'authorial']),
    deliveryMode: z.enum(['digital', 'printed', 'manual']),
    cardId: z.string().uuid('cardId deve ser UUID válido'),
    stampId: z.string().uuid().optional(),
    /**
     * Acabamento escolhido pelo cliente (independente do catálogo):
     * cor do cartão, cor do envelope e fonte do texto. Quando ausentes, a API
     * usa a cor do cartão do catálogo, marfim no envelope e a fonte clássica.
     */
    cardColor: z.enum(COLOR_KEYS).optional().nullable(),
    envelopeColor: z.enum(COLOR_KEYS).optional().nullable(),
    fontFamily: z.enum(FONT_KEYS).optional().nullable(),
    /** Dados do evento (convite): obrigatórios quando kind === 'invitation'. */
    eventTitle: z.string().min(1).max(160).optional().nullable(),
    eventDate: z.coerce.date().optional().nullable(),
    eventLocation: z.string().min(1).max(200).optional().nullable(),
    eventHosts: z.string().min(1).max(200).optional().nullable(),
    /**
     * Identidade do remetente (§3.2.1 do plano): por carta.
     * isAnonymous=false (padrão) → o nome do remetente aparece no cartão, envelope e e-mail.
     * isAnonymous=true → o destinatário não vê quem enviou; senderName fica nulo.
     * O remetente real fica registrado internamente e visível só para a equipe/admin.
     */
    isAnonymous: z.boolean().default(false),
    senderName: z.string().min(1).max(100).optional().nullable(),
    content: z.string().optional(),
    scheduledFor: z.coerce.date().optional(),
    address: z
        .object({
        street: z.string().min(1),
        number: z.string().min(1),
        complement: z.string().optional(),
        city: z.string().min(1),
        state: z.string().length(2, 'Estado deve ter 2 letras (UF)'),
        zipCode: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido (formato 00000-000)'),
        country: z.string().default('Brasil'),
    })
        .optional(),
});
/**
 * Schema para criação de carta ou convite. No convite, os dados do evento
 * (título, data/hora, local e anfitriões) são obrigatórios. No modo autoral
 * a fonte é restrita a Bastão ou Cursiva (sem escolha, a API usa Cursiva).
 */
export const letterCreateSchema = letterBaseSchema.superRefine((data, ctx) => {
    if (data.writingMode === 'authorial' &&
        data.fontFamily &&
        !AUTHORIAL_FONT_KEYS.includes(data.fontFamily)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['fontFamily'],
            message: 'No modo autoral, a fonte deve ser Bastão ou Cursiva.',
        });
    }
    if (data.kind !== 'invitation')
        return;
    if (!data.eventTitle?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['eventTitle'], message: 'Título do evento é obrigatório no convite' });
    }
    if (!data.eventDate) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['eventDate'], message: 'Data e hora do evento são obrigatórias no convite' });
    }
    if (!data.eventLocation?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['eventLocation'], message: 'Local do evento é obrigatório no convite' });
    }
    if (!data.eventHosts?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['eventHosts'], message: 'Anfitrião(ões) é obrigatório no convite' });
    }
});
/**
 * Schema para atualização parcial de carta/convite (todos os campos opcionais).
 */
export const letterUpdateSchema = letterBaseSchema.partial();
/**
 * Schema da confirmação de presença (RSVP) pelo link público do convite.
 * guestToken (opcional) identifica o convidado da lista no link individual;
 * token inválido é tratado como link genérico, sem erro.
 */
export const rsvpCreateSchema = z.object({
    guestName: z.string().min(1, 'Nome é obrigatório').max(100),
    attending: z.boolean(),
    companions: z.number().int().min(0).max(20).default(0),
    message: z.string().max(500).optional().nullable(),
    guestToken: z.string().max(128).optional().nullable(),
});
/**
 * Schema para adicionar um convidado manualmente à lista do convite.
 */
export const guestCreateSchema = z.object({
    name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres').max(120),
    email: z.string().trim().email('E-mail inválido').max(160).optional().nullable(),
    phone: z.string().trim().min(8, 'Telefone inválido').max(30).optional().nullable(),
    companionsAllowed: z.number().int().min(0).max(20).default(0),
});
/**
 * Schema da importação de convidados por texto colado (um por linha).
 * A importação por arquivo (.csv/.txt/.xlsx) usa multipart no mesmo endpoint.
 */
export const guestImportTextSchema = z.object({
    text: z.string().min(1, 'Cole a lista de convidados.').max(200_000),
});
/**
 * Schema para item de pedido (carta ou produto).
 */
const orderItemSchema = z.object({
    type: z.enum(['letter', 'product']),
    refId: z.string().uuid('refId deve ser UUID válido'),
    quantity: z.number().int().positive('Quantidade deve ser positiva'),
});
/**
 * Schema para criação de pedido.
 * items: array de itens (carta ou produto).
 * deliveryAddress: obrigatório se houver item com deliveryMode printed/manual.
 */
export const orderCreateSchema = z.object({
    items: z.array(orderItemSchema).min(1, 'Pedido deve ter pelo menos 1 item'),
    deliveryAddress: z
        .object({
        street: z.string().min(1),
        number: z.string().min(1),
        complement: z.string().optional(),
        city: z.string().min(1),
        state: z.string().length(2),
        zipCode: z.string().regex(/^\d{5}-?\d{3}$/),
        country: z.string().default('Brasil'),
    })
        .optional(),
});
/**
 * Schema para criação de produto físico.
 */
export const productCreateSchema = z.object({
    name: z.string().min(1).max(120),
    description: z.string().min(1).max(2000),
    priceCents: z.number().int().nonnegative(),
    stock: z.number().int().nonnegative(),
    minStock: z.number().int().nonnegative(),
    imageUrl: z.string().url().optional().or(z.literal('')),
    category: z.enum([
        'organizador',
        'caixa_correio',
        'papelaria',
        'album',
        'selo',
        'outros',
    ]),
    isActive: z.boolean().default(true),
});
/**
 * Schema para criação de post do blog.
 */
export const blogPostCreateSchema = z.object({
    slug: z.string().min(1).max(180).regex(/^[a-z0-9-]+$/, 'Slug deve conter apenas letras minúsculas, números e hífens'),
    title: z.string().min(1).max(200),
    excerpt: z.string().min(1).max(300),
    content: z.string().min(1),
    coverImageUrl: z.string().url().optional().or(z.literal('')),
    published: z.boolean().default(false),
});
/**
 * Schema de registro de usuário.
 */
export const registerSchema = z.object({
    name: z.string().min(1, 'Nome é obrigatório').max(100),
    email: z.string().email('E-mail inválido'),
    password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres').max(128),
});
/**
 * Schema de login.
 */
export const loginSchema = z.object({
    email: z.string().email('E-mail inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
});
/**
 * Schema de troca de senha (usuário logado).
 */
export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, 'Senha atual é obrigatória'),
    newPassword: z.string().min(8, 'Nova senha deve ter no mínimo 8 caracteres').max(128),
});
