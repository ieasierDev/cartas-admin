import { z } from 'zod';
/**
 * Schema para criação de carta ou convite. No convite, os dados do evento
 * (título, data/hora, local e anfitriões) são obrigatórios. No modo autoral
 * a fonte é restrita a Bastão ou Cursiva (sem escolha, a API usa Cursiva).
 */
export declare const letterCreateSchema: z.ZodEffects<z.ZodObject<{
    /** Tipo de correspondência: carta (padrão) ou convite de evento. */
    kind: z.ZodDefault<z.ZodEnum<["letter", "invitation"]>>;
    title: z.ZodString;
    theme: z.ZodString;
    recipientName: z.ZodString;
    recipientRelation: z.ZodString;
    sentiment: z.ZodEnum<["amor", "carinho", "alegria", "calma", "esperanca", "paz", "luto", "entusiasmo", "admiracao", "aconchego"]>;
    tone: z.ZodString;
    writingMode: z.ZodEnum<["ai", "hybrid", "authorial"]>;
    deliveryMode: z.ZodEnum<["digital", "printed", "manual"]>;
    cardId: z.ZodString;
    stampId: z.ZodOptional<z.ZodString>;
    /**
     * Acabamento escolhido pelo cliente (independente do catálogo):
     * cor do cartão, cor do envelope e fonte do texto. Quando ausentes, a API
     * usa a cor do cartão do catálogo, marfim no envelope e a fonte clássica.
     */
    cardColor: z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").ColorKey, ...import("./types").ColorKey[]]>>>;
    envelopeColor: z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").ColorKey, ...import("./types").ColorKey[]]>>>;
    fontFamily: z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").FontKey, ...import("./types").FontKey[]]>>>;
    /** Dados do evento (convite): obrigatórios quando kind === 'invitation'. */
    eventTitle: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    eventDate: z.ZodNullable<z.ZodOptional<z.ZodDate>>;
    eventLocation: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    eventHosts: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    /**
     * Identidade do remetente (§3.2.1 do plano): por carta.
     * isAnonymous=false (padrão) → o nome do remetente aparece no cartão, envelope e e-mail.
     * isAnonymous=true → o destinatário não vê quem enviou; senderName fica nulo.
     * O remetente real fica registrado internamente e visível só para a equipe/admin.
     */
    isAnonymous: z.ZodDefault<z.ZodBoolean>;
    senderName: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    content: z.ZodOptional<z.ZodString>;
    scheduledFor: z.ZodOptional<z.ZodDate>;
    address: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        number: z.ZodString;
        complement: z.ZodOptional<z.ZodString>;
        city: z.ZodString;
        state: z.ZodString;
        zipCode: z.ZodString;
        country: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    }, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    kind: "letter" | "invitation";
    title: string;
    theme: string;
    recipientName: string;
    recipientRelation: string;
    sentiment: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego";
    tone: string;
    writingMode: "ai" | "hybrid" | "authorial";
    deliveryMode: "digital" | "printed" | "manual";
    cardId: string;
    isAnonymous: boolean;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    } | undefined;
}, {
    title: string;
    theme: string;
    recipientName: string;
    recipientRelation: string;
    sentiment: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego";
    tone: string;
    writingMode: "ai" | "hybrid" | "authorial";
    deliveryMode: "digital" | "printed" | "manual";
    cardId: string;
    kind?: "letter" | "invitation" | undefined;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    isAnonymous?: boolean | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    } | undefined;
}>, {
    kind: "letter" | "invitation";
    title: string;
    theme: string;
    recipientName: string;
    recipientRelation: string;
    sentiment: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego";
    tone: string;
    writingMode: "ai" | "hybrid" | "authorial";
    deliveryMode: "digital" | "printed" | "manual";
    cardId: string;
    isAnonymous: boolean;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    } | undefined;
}, {
    title: string;
    theme: string;
    recipientName: string;
    recipientRelation: string;
    sentiment: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego";
    tone: string;
    writingMode: "ai" | "hybrid" | "authorial";
    deliveryMode: "digital" | "printed" | "manual";
    cardId: string;
    kind?: "letter" | "invitation" | undefined;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    isAnonymous?: boolean | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    } | undefined;
}>;
/**
 * Schema para atualização parcial de carta/convite (todos os campos opcionais).
 */
export declare const letterUpdateSchema: z.ZodObject<{
    kind: z.ZodOptional<z.ZodDefault<z.ZodEnum<["letter", "invitation"]>>>;
    title: z.ZodOptional<z.ZodString>;
    theme: z.ZodOptional<z.ZodString>;
    recipientName: z.ZodOptional<z.ZodString>;
    recipientRelation: z.ZodOptional<z.ZodString>;
    sentiment: z.ZodOptional<z.ZodEnum<["amor", "carinho", "alegria", "calma", "esperanca", "paz", "luto", "entusiasmo", "admiracao", "aconchego"]>>;
    tone: z.ZodOptional<z.ZodString>;
    writingMode: z.ZodOptional<z.ZodEnum<["ai", "hybrid", "authorial"]>>;
    deliveryMode: z.ZodOptional<z.ZodEnum<["digital", "printed", "manual"]>>;
    cardId: z.ZodOptional<z.ZodString>;
    stampId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    cardColor: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").ColorKey, ...import("./types").ColorKey[]]>>>>;
    envelopeColor: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").ColorKey, ...import("./types").ColorKey[]]>>>>;
    fontFamily: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodEnum<[import("./types").FontKey, ...import("./types").FontKey[]]>>>>;
    eventTitle: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    eventDate: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodDate>>>;
    eventLocation: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    eventHosts: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    isAnonymous: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
    content: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    scheduledFor: z.ZodOptional<z.ZodOptional<z.ZodDate>>;
    address: z.ZodOptional<z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        number: z.ZodString;
        complement: z.ZodOptional<z.ZodString>;
        city: z.ZodString;
        state: z.ZodString;
        zipCode: z.ZodString;
        country: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    }, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    }>>>;
}, "strip", z.ZodTypeAny, {
    kind?: "letter" | "invitation" | undefined;
    title?: string | undefined;
    theme?: string | undefined;
    recipientName?: string | undefined;
    recipientRelation?: string | undefined;
    sentiment?: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego" | undefined;
    tone?: string | undefined;
    writingMode?: "ai" | "hybrid" | "authorial" | undefined;
    deliveryMode?: "digital" | "printed" | "manual" | undefined;
    cardId?: string | undefined;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    isAnonymous?: boolean | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    } | undefined;
}, {
    kind?: "letter" | "invitation" | undefined;
    title?: string | undefined;
    theme?: string | undefined;
    recipientName?: string | undefined;
    recipientRelation?: string | undefined;
    sentiment?: "amor" | "carinho" | "alegria" | "calma" | "esperanca" | "paz" | "luto" | "entusiasmo" | "admiracao" | "aconchego" | undefined;
    tone?: string | undefined;
    writingMode?: "ai" | "hybrid" | "authorial" | undefined;
    deliveryMode?: "digital" | "printed" | "manual" | undefined;
    cardId?: string | undefined;
    stampId?: string | undefined;
    cardColor?: import("./types").ColorKey | null | undefined;
    envelopeColor?: import("./types").ColorKey | null | undefined;
    fontFamily?: import("./types").FontKey | null | undefined;
    eventTitle?: string | null | undefined;
    eventDate?: Date | null | undefined;
    eventLocation?: string | null | undefined;
    eventHosts?: string | null | undefined;
    isAnonymous?: boolean | undefined;
    senderName?: string | null | undefined;
    content?: string | undefined;
    scheduledFor?: Date | undefined;
    address?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    } | undefined;
}>;
/**
 * Schema da confirmação de presença (RSVP) pelo link público do convite.
 * guestToken (opcional) identifica o convidado da lista no link individual;
 * token inválido é tratado como link genérico, sem erro.
 */
export declare const rsvpCreateSchema: z.ZodObject<{
    guestName: z.ZodString;
    attending: z.ZodBoolean;
    companions: z.ZodDefault<z.ZodNumber>;
    message: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    guestToken: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    guestName: string;
    attending: boolean;
    companions: number;
    message?: string | null | undefined;
    guestToken?: string | null | undefined;
}, {
    guestName: string;
    attending: boolean;
    message?: string | null | undefined;
    companions?: number | undefined;
    guestToken?: string | null | undefined;
}>;
/**
 * Schema para adicionar um convidado manualmente à lista do convite.
 */
export declare const guestCreateSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    phone: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    companionsAllowed: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    name: string;
    companionsAllowed: number;
    email?: string | null | undefined;
    phone?: string | null | undefined;
}, {
    name: string;
    email?: string | null | undefined;
    phone?: string | null | undefined;
    companionsAllowed?: number | undefined;
}>;
/**
 * Schema da importação de convidados por texto colado (um por linha).
 * A importação por arquivo (.csv/.txt/.xlsx) usa multipart no mesmo endpoint.
 */
export declare const guestImportTextSchema: z.ZodObject<{
    text: z.ZodString;
}, "strip", z.ZodTypeAny, {
    text: string;
}, {
    text: string;
}>;
/**
 * Schema para criação de pedido.
 * items: array de itens (carta ou produto).
 * deliveryAddress: obrigatório se houver item com deliveryMode printed/manual.
 */
export declare const orderCreateSchema: z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["letter", "product"]>;
        refId: z.ZodString;
        quantity: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        type: "letter" | "product";
        refId: string;
        quantity: number;
    }, {
        type: "letter" | "product";
        refId: string;
        quantity: number;
    }>, "many">;
    deliveryAddress: z.ZodOptional<z.ZodObject<{
        street: z.ZodString;
        number: z.ZodString;
        complement: z.ZodOptional<z.ZodString>;
        city: z.ZodString;
        state: z.ZodString;
        zipCode: z.ZodString;
        country: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    }, {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    items: {
        type: "letter" | "product";
        refId: string;
        quantity: number;
    }[];
    deliveryAddress?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
        complement?: string | undefined;
    } | undefined;
}, {
    items: {
        type: "letter" | "product";
        refId: string;
        quantity: number;
    }[];
    deliveryAddress?: {
        number: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        complement?: string | undefined;
        country?: string | undefined;
    } | undefined;
}>;
/**
 * Schema para criação de produto físico.
 */
export declare const productCreateSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    priceCents: z.ZodNumber;
    stock: z.ZodNumber;
    minStock: z.ZodNumber;
    imageUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    category: z.ZodEnum<["organizador", "caixa_correio", "papelaria", "album", "selo", "outros"]>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    description: string;
    priceCents: number;
    stock: number;
    minStock: number;
    category: "organizador" | "caixa_correio" | "papelaria" | "album" | "selo" | "outros";
    isActive: boolean;
    imageUrl?: string | undefined;
}, {
    name: string;
    description: string;
    priceCents: number;
    stock: number;
    minStock: number;
    category: "organizador" | "caixa_correio" | "papelaria" | "album" | "selo" | "outros";
    imageUrl?: string | undefined;
    isActive?: boolean | undefined;
}>;
/**
 * Schema para criação de post do blog.
 */
export declare const blogPostCreateSchema: z.ZodObject<{
    slug: z.ZodString;
    title: z.ZodString;
    excerpt: z.ZodString;
    content: z.ZodString;
    coverImageUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    published: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    title: string;
    content: string;
    slug: string;
    excerpt: string;
    published: boolean;
    coverImageUrl?: string | undefined;
}, {
    title: string;
    content: string;
    slug: string;
    excerpt: string;
    coverImageUrl?: string | undefined;
    published?: boolean | undefined;
}>;
/**
 * Schema de registro de usuário.
 */
export declare const registerSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    email: string;
    password: string;
}, {
    name: string;
    email: string;
    password: string;
}>;
/**
 * Schema de login.
 */
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
/**
 * Schema de troca de senha (usuário logado).
 */
export declare const changePasswordSchema: z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    currentPassword: string;
    newPassword: string;
}, {
    currentPassword: string;
    newPassword: string;
}>;
/**
 * Tipos inferidos dos schemas para uso em controllers/services.
 */
export type LetterCreateInput = z.infer<typeof letterCreateSchema>;
export type LetterUpdateInput = z.infer<typeof letterUpdateSchema>;
export type RsvpCreateInput = z.infer<typeof rsvpCreateSchema>;
export type GuestCreateInput = z.infer<typeof guestCreateSchema>;
export type GuestImportTextInput = z.infer<typeof guestImportTextSchema>;
export type OrderCreateInput = z.infer<typeof orderCreateSchema>;
export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type BlogPostCreateInput = z.infer<typeof blogPostCreateSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
//# sourceMappingURL=schemas.d.ts.map