export interface DocumentAttachment {
  name: string;
  size: string;
  type: string; // e.g., "pdf", "doc", "image", "zip", etc.
  url?: string;
}

export type CommentClassification =
  | "Solução"
  | "Explicação"
  | "Dúvida"
  | "Destaque"
  | "Geral";

export interface Comment {
  id: string;
  autor: string;
  papel: "Aluno" | "Professor" | "Responsável" | "Coordenação";
  avatarText?: string;
  avatarBg?: string;
  tempo: string;
  conteudo: string;
  curtidas: number;
  curtidoPorMim?: boolean;
  classificacao?: CommentClassification;
  documento?: DocumentAttachment;
}

export type PostTipo =
  | "Desafio/Revisão"
  | "Post"
  | "Aviso"
  | "Dúvida"
  | "Material"
  | "Comunicado";

export interface Post {
  id: string;
  autor: string;
  papel: "Aluno" | "Professor" | "Responsável" | "Coordenação";
  avatarText?: string;
  avatarBg?: string;
  tempo: string;
  tipo: PostTipo;
  conteudo: string;
  imagem?: string;
  documento?: DocumentAttachment;
  curtidas: number;
  curtidoPorMim?: boolean;
  comentarios: Comment[];
  turma?: string;
}

