// "Banco de dados" em memória para a demo da LITERATA.
//
// Os dados vivem no processo do servidor. Usuários cadastrados durante a
// execução persistem até o servidor reiniciar. Os usuários semeados abaixo
// existem sempre, para testar login dos 3 tipos de conta.

import { hashPassword } from "./auth";
import type {
  Contratacao,
  Obra,
  PublicUser,
  Servico,
  UserRole,
} from "./types";

interface StoredUser extends PublicUser {
  passwordHash: string;
}

const BRAND_COLORS = ["#009c3b", "#002776", "#c9a200", "#1b3fa0", "#00712b"];
function colorFor(seed: string): string {
  const sum = [...seed].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return BRAND_COLORS[sum % BRAND_COLORS.length];
}

// Senha padrão de TODAS as contas semeadas (documentada no README).
const DEMO_PASSWORD = "Senha123";

function seedUser(
  partial: Omit<PublicUser, "avatarColor" | "createdAt">,
): StoredUser {
  return {
    ...partial,
    avatarColor: colorFor(partial.name),
    createdAt: "2025-01-15T10:00:00.000Z",
    passwordHash: hashPassword(DEMO_PASSWORD),
  };
}

/* ----------------------------- Usuários ----------------------------- */

const users: StoredUser[] = [
  // Conta de demonstração — LEITOR
  seedUser({
    id: "u-leitor",
    name: "Bruno Leitor",
    email: "leitor@literata.com",
    role: "leitor",
    bio: "Devoro ficção brasileira e adoro acompanhar autores independentes.",
    city: "Curitiba",
  }),
  // Conta de demonstração — AUTOR
  seedUser({
    id: "u-marina",
    name: "Marina Silva",
    email: "autor@literata.com",
    role: "autor",
    bio: "Escritora de ficção contemporânea. Em busca da publicação perfeita.",
    city: "São Paulo",
  }),
  // Conta de demonstração — LITERATA
  seedUser({
    id: "u-helena",
    name: "Helena Montenegro",
    email: "literata@literata.com",
    role: "literata",
    bio: "Revisora premium com 12 anos de experiência em ficção e não-ficção.",
    specialties: ["Revisão Ortográfica", "Revisão Gramatical", "Preparação de Texto"],
    rating: 4.9,
    city: "Rio de Janeiro",
  }),

  // Outros autores
  seedUser({
    id: "u-carlos",
    name: "Carlos Mendes",
    email: "carlos@literata.com",
    role: "autor",
    bio: "Autor de ficção científica e fantasia. Construindo universos há 10 anos.",
    city: "Belo Horizonte",
  }),
  seedUser({
    id: "u-laura",
    name: "Laura Beatriz",
    email: "laura@literata.com",
    role: "autor",
    bio: "Romancista. Histórias sobre amor, perda e recomeços.",
    city: "Porto Alegre",
  }),
  seedUser({
    id: "u-rafael",
    name: "Rafael Costa",
    email: "rafael@literata.com",
    role: "autor",
    bio: "Suspense e thriller psicológico. O leitor nunca está seguro.",
    city: "Recife",
  }),

  // Outras literatas
  seedUser({
    id: "u-arthur",
    name: "Arthur Bittencourt",
    email: "arthur@literata.com",
    role: "literata",
    bio: "Diagramador profissional. Transformo manuscritos em livros impecáveis.",
    specialties: ["Diagramação", "Formatação"],
    rating: 4.8,
    city: "Florianópolis",
  }),
  seedUser({
    id: "u-clarice",
    name: "Clarice Lis",
    email: "clarice@literata.com",
    role: "literata",
    bio: "Preparadora e revisora de texto. Cuido de cada vírgula como se fosse minha.",
    specialties: ["Revisão Gramatical", "Preparação de Texto"],
    rating: 4.8,
    city: "Salvador",
  }),
  seedUser({
    id: "u-ricardo",
    name: "Ricardo Alencar",
    email: "ricardo@literata.com",
    role: "literata",
    bio: "Designer de capas e identidade visual para livros independentes.",
    specialties: ["Capa e Identidade Visual", "Formatação"],
    rating: 4.7,
    city: "Fortaleza",
  }),
];

/* ------------------------------ Obras ------------------------------ */

const obras: Obra[] = [
  {
    id: "1",
    title: "Ecos do Silêncio",
    authorId: "u-marina",
    authorName: "Marina Silva",
    genre: "Ficção",
    synopsis:
      "Após perder a audição, uma pianista redescobre o mundo através das vibrações e dos silêncios que ninguém mais percebe.",
    coverUrl: "/images/cover_1.png",
    words: 85000,
    status: "Buscando Literata",
    likes: 342,
  },
  {
    id: "2",
    title: "O Enigma de Orion",
    authorId: "u-carlos",
    authorName: "Carlos Mendes",
    genre: "Ficção Científica",
    synopsis:
      "Uma sonda perdida há séculos volta ao Sistema Solar transmitindo uma mensagem em uma língua que ainda não existe.",
    coverUrl: "/images/cover_2.png",
    words: 120000,
    status: "Em Revisão",
    hiredLiterataId: "u-clarice",
    hiredLiterataName: "Clarice Lis",
    likes: 521,
  },
  {
    id: "3",
    title: "Jardins de Vidro",
    authorId: "u-laura",
    authorName: "Laura Beatriz",
    genre: "Romance",
    synopsis:
      "Dois estranhos dividem um jardim comunitário e, estação após estação, descobrem que algumas raízes crescem mais fundo que o esperado.",
    coverUrl: "/images/cover_3.png",
    words: 65000,
    status: "Publicada",
    hiredLiterataId: "u-helena",
    hiredLiterataName: "Helena Montenegro",
    likes: 718,
    publishedAt: "2025-03-10T00:00:00.000Z",
  },
  {
    id: "4",
    title: "Sombras do Passado",
    authorId: "u-rafael",
    authorName: "Rafael Costa",
    genre: "Suspense",
    synopsis:
      "Uma detetive aposentada recebe cartas escritas com a letra de sua irmã — morta há vinte anos.",
    coverUrl: "/images/cover_4.png",
    words: 95000,
    status: "Buscando Literata",
    likes: 489,
  },
  {
    id: "5",
    title: "A Última Estação",
    authorId: "u-marina",
    authorName: "Marina Silva",
    genre: "Drama",
    synopsis:
      "No último trem de uma linha que será desativada, sete passageiros revisitam a noite que mudou suas vidas.",
    coverUrl: "/images/cover_1.png",
    words: 72000,
    status: "Rascunho",
    likes: 56,
  },
];

/* ---------------------------- Serviços ---------------------------- */

const servicos: Servico[] = [
  {
    id: "s1",
    literataId: "u-helena",
    literataName: "Helena Montenegro",
    title: "Revisão ortográfica e gramatical completa",
    type: "Revisão Ortográfica",
    description:
      "Revisão linha a linha, padronização ortográfica conforme o Acordo Ortográfico e relatório de inconsistências.",
    priceFrom: 0.02,
    deliveryDays: 14,
    rating: 4.9,
    reviews: 87,
  },
  {
    id: "s2",
    literataId: "u-helena",
    literataName: "Helena Montenegro",
    title: "Preparação de texto para publicação",
    type: "Preparação de Texto",
    description:
      "Análise de coesão, coerência, ritmo e clareza, com sugestões de reescrita preservando sua voz autoral.",
    priceFrom: 0.04,
    deliveryDays: 21,
    rating: 4.9,
    reviews: 42,
  },
  {
    id: "s3",
    literataId: "u-arthur",
    literataName: "Arthur Bittencourt",
    title: "Diagramação profissional de miolo",
    type: "Diagramação",
    description:
      "Diagramação de miolo para impressão e e-book, com tipografia, espaçamento e elementos gráficos sob medida.",
    priceFrom: 900,
    deliveryDays: 10,
    rating: 4.8,
    reviews: 63,
  },
  {
    id: "s4",
    literataId: "u-clarice",
    literataName: "Clarice Lis",
    title: "Revisão gramatical detalhada",
    type: "Revisão Gramatical",
    description:
      "Foco em concordância, regência, pontuação e fluidez. Entrega com controle de alterações.",
    priceFrom: 0.025,
    deliveryDays: 12,
    rating: 4.8,
    reviews: 51,
  },
  {
    id: "s5",
    literataId: "u-ricardo",
    literataName: "Ricardo Alencar",
    title: "Capa profissional + identidade visual",
    type: "Capa e Identidade Visual",
    description:
      "Conceito de capa, tratamento de imagem, tipografia e versões para impressão e lojas digitais.",
    priceFrom: 1200,
    deliveryDays: 15,
    rating: 4.7,
    reviews: 38,
  },
  {
    id: "s6",
    literataId: "u-ricardo",
    literataName: "Ricardo Alencar",
    title: "Formatação para e-book (ePub/Kindle)",
    type: "Formatação",
    description:
      "Conversão e formatação responsiva para ePub e Kindle, com sumário navegável e validação.",
    priceFrom: 450,
    deliveryDays: 7,
    rating: 4.7,
    reviews: 29,
  },
];

/* -------------------------- Contratações -------------------------- */

const contratacoes: Contratacao[] = [
  {
    id: "c1",
    servicoId: "s2",
    servicoTitle: "Preparação de texto para publicação",
    autorId: "u-marina",
    autorName: "Marina Silva",
    literataId: "u-helena",
    literataName: "Helena Montenegro",
    obraTitle: "Ecos do Silêncio",
    status: "Pendente",
    createdAt: "2025-05-20T14:30:00.000Z",
  },
  {
    id: "c2",
    servicoId: "s4",
    servicoTitle: "Revisão gramatical detalhada",
    autorId: "u-carlos",
    autorName: "Carlos Mendes",
    literataId: "u-clarice",
    literataName: "Clarice Lis",
    obraTitle: "O Enigma de Orion",
    status: "Em Andamento",
    createdAt: "2025-04-02T09:15:00.000Z",
  },
];

/* --------------------------- Utilidades --------------------------- */

function toPublic(u: StoredUser): PublicUser {
  // Remove o hash da senha antes de expor.
  const { passwordHash: _omit, ...pub } = u;
  void _omit;
  return pub;
}

let idCounter = 1000;
function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

/* ----------------------------- Queries ----------------------------- */

export const db = {
  // Usuários
  findUserByEmail(email: string): StoredUser | undefined {
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },
  findUserById(id: string): StoredUser | undefined {
    return users.find((u) => u.id === id);
  },
  publicUserById(id: string): PublicUser | undefined {
    const u = this.findUserById(id);
    return u ? toPublic(u) : undefined;
  },
  listUsersByRole(role: UserRole): PublicUser[] {
    return users.filter((u) => u.role === role).map(toPublic);
  },
  createUser(input: {
    name: string;
    email: string;
    role: UserRole;
    passwordHash: string;
  }): PublicUser {
    const user: StoredUser = {
      id: nextId("u"),
      name: input.name,
      email: input.email,
      role: input.role,
      bio: "",
      avatarColor: colorFor(input.name),
      createdAt: new Date().toISOString(),
      passwordHash: input.passwordHash,
      ...(input.role === "literata" ? { specialties: [], rating: 0 } : {}),
    };
    users.push(user);
    return toPublic(user);
  },

  // Obras
  listObras(): Obra[] {
    return [...obras];
  },
  publicObras(): Obra[] {
    // Leitores veem tudo, exceto rascunhos.
    return obras.filter((o) => o.status !== "Rascunho");
  },
  obraById(id: string): Obra | undefined {
    return obras.find((o) => o.id === id);
  },
  obrasByAuthor(authorId: string): Obra[] {
    return obras.filter((o) => o.authorId === authorId);
  },

  // Serviços
  listServicos(): Servico[] {
    return [...servicos];
  },
  servicoById(id: string): Servico | undefined {
    return servicos.find((s) => s.id === id);
  },
  servicosByLiterata(literataId: string): Servico[] {
    return servicos.filter((s) => s.literataId === literataId);
  },

  // Contratações
  contratacoesByLiterata(literataId: string): Contratacao[] {
    return contratacoes.filter((c) => c.literataId === literataId);
  },
  contratacoesByAutor(autorId: string): Contratacao[] {
    return contratacoes.filter((c) => c.autorId === autorId);
  },
};
