// Tipos compartilhados da plataforma LITERATA.

export type UserRole = "leitor" | "literata" | "autor";

export const ROLES: UserRole[] = ["leitor", "literata", "autor"];

export const ROLE_LABELS: Record<UserRole, string> = {
  leitor: "Leitor",
  literata: "Literata",
  autor: "Autor",
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  leitor:
    "Explore obras, descubra autores e acompanhe os bastidores das publicações.",
  literata:
    "Divulgue seu trabalho — revisão, ortografia, formatação, diagramação — e seja contratado por autores.",
  autor:
    "Publique suas obras e contrate literatas para revisar, formatar e lapidar seus textos.",
};

// Usuário público (nunca expõe hash/senha).
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  bio: string;
  avatarColor: string;
  createdAt: string;
  // Campos específicos por papel
  specialties?: ServiceType[]; // literata
  rating?: number; // literata
  city?: string;
}

export type ServiceType =
  | "Revisão Ortográfica"
  | "Revisão Gramatical"
  | "Formatação"
  | "Diagramação"
  | "Preparação de Texto"
  | "Capa e Identidade Visual";

export const SERVICE_TYPES: ServiceType[] = [
  "Revisão Ortográfica",
  "Revisão Gramatical",
  "Formatação",
  "Diagramação",
  "Preparação de Texto",
  "Capa e Identidade Visual",
];

export type ObraStatus =
  | "Rascunho"
  | "Buscando Literata"
  | "Em Revisão"
  | "Publicada";

export const OBRA_STATUS: ObraStatus[] = [
  "Rascunho",
  "Buscando Literata",
  "Em Revisão",
  "Publicada",
];

export interface Obra {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  genre: string;
  synopsis: string;
  coverUrl: string;
  words: number;
  status: ObraStatus;
  hiredLiterataId?: string;
  hiredLiterataName?: string;
  likes: number;
  publishedAt?: string;
}

export interface Servico {
  id: string;
  literataId: string;
  literataName: string;
  title: string;
  type: ServiceType;
  description: string;
  priceFrom: number; // R$
  deliveryDays: number;
  rating: number;
  reviews: number;
}

// Contratação (pedido de um autor a um literata).
export type ContratacaoStatus =
  | "Pendente"
  | "Aceita"
  | "Em Andamento"
  | "Concluída"
  | "Recusada";

export interface Contratacao {
  id: string;
  servicoId: string;
  servicoTitle: string;
  autorId: string;
  autorName: string;
  literataId: string;
  literataName: string;
  obraTitle: string;
  status: ContratacaoStatus;
  createdAt: string;
}
