import { z } from 'zod';
/**
 * Schema para criação de carta.
 * Campos obrigatórios: title, theme, recipientName, recipientRelation, sentiment, tone,
 * writingMode, deliveryMode, cardId.
 * Opcionais: stampId, content, scheduledFor, address (obrigatório se deliveryMode === 'printed' ou 'manual').
 */
export const letterCreateSchema = z.object({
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
 * Schema para atualização parcial de carta (todos os campos opcionais).
 */
export const letterUpdateSchema = letterCreateSchema.partial();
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
