"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = exports.loginSchema = exports.registerSchema = exports.blogPostCreateSchema = exports.productCreateSchema = exports.orderCreateSchema = exports.letterUpdateSchema = exports.letterCreateSchema = void 0;
const zod_1 = require("zod");
/**
 * Schema para criação de carta.
 * Campos obrigatórios: title, theme, recipientName, recipientRelation, sentiment, tone,
 * writingMode, deliveryMode, cardId.
 * Opcionais: stampId, content, scheduledFor, address (obrigatório se deliveryMode === 'printed' ou 'manual').
 */
exports.letterCreateSchema = zod_1.z.object({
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
 * Schema para atualização parcial de carta (todos os campos opcionais).
 */
exports.letterUpdateSchema = exports.letterCreateSchema.partial();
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
