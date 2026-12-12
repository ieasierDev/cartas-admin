import type { LetterStatus, OrderStatus, WritingMode, DeliveryMode, Role, LetterKind, GuestStatus } from 'cartas-shared';

export function guestStatusLabel(status: GuestStatus): string {
  switch (status) {
    case 'confirmed':
      return 'Confirmado';
    case 'declined':
      return 'Não vai';
    case 'pending':
      return 'Pendente';
    default:
      return status;
  }
}

export function kindLabel(kind: LetterKind): string {
  return kind === 'invitation' ? 'Convite' : 'Carta';
}

export function letterStatusLabel(status: LetterStatus): string {
  switch (status) {
    case 'draft':
      return 'Rascunho';
    case 'ready':
      return 'Pronta';
    case 'paid':
      return 'Paga';
    case 'in_production':
      return 'Em produção';
    case 'sent':
      return 'Enviada';
    case 'delivered':
      return 'Entregue';
    case 'cancelled':
      return 'Cancelada';
    default:
      return status;
  }
}

export function orderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case 'pending':
      return 'Pendente';
    case 'paid':
      return 'Pago';
    case 'failed':
      return 'Falhado';
    case 'refunded':
      return 'Reembolsado';
    case 'cancelled':
      return 'Cancelado';
    default:
      return status;
  }
}

export function writingModeLabel(mode: WritingMode): string {
  switch (mode) {
    case 'ai':
      return 'Totalmente por IA';
    case 'hybrid':
      return 'Híbrida (IA + texto próprio)';
    case 'authorial':
      return 'Autoral';
    default:
      return mode;
  }
}

export function deliveryModeLabel(mode: DeliveryMode): string {
  switch (mode) {
    case 'manual':
      return 'Escrita à mão';
    case 'digital':
      return 'Digital';
    case 'printed':
      return 'Impressa + envelope';
    default:
      return mode;
  }
}

export function productionStatusLabel(status: 'queued' | 'processing' | 'done' | 'failed'): string {
  switch (status) {
    case 'queued':
      return 'Na fila';
    case 'processing':
      return 'Em produção';
    case 'done':
      return 'Concluída';
    case 'failed':
      return 'Falhou';
    default:
      return status;
  }
}

export function roleLabel(role: Role): string {
  switch (role) {
    case 'customer':
      return 'Cliente';
    case 'operator':
      return 'Operador';
    case 'admin':
      return 'Administrador';
    default:
      return role;
  }
}
