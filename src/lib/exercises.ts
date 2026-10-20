export const PONTOS_POR_ACERTO = 10;

export const SUBJECT_NAMES: Record<number, string> = {
  1: "Física",
  2: "Química",
  3: "Matemática",
};

export type ExerciseAlternative = {
  id: number;
  resposta: string;
};

export type Exercise = {
  id: number;
  codigo?: string | null;
  enunciado: string;
  alternativas: ExerciseAlternative[];
  resposta?: { alternativa_id: number; correta: boolean } | null;
  acertou_alguma_vez?: boolean;
  alternativa_correta_id?: number | null;
  explicacao?: string | null;
};

export type ExerciseAula = {
  id: number;
  slug?: string | null;
  nome?: string | null;
  materia_id: number;
  resumo?: string | null;
  materia?: string;
  matriculado: boolean;
};

export type ExerciseDetailResponse = {
  aula: ExerciseAula;
  total: number;
  acertos: number;
  pontuacao: number;
  exercicios: Exercise[];
};

export type ExerciseListItem = {
  id: number;
  slug?: string | null;
  nome?: string | null;
  materia_id: number;
  resumo?: string | null;
  total: number;
  respondidas: number;
  acertos: number;
  pontos: number;
  concluida: boolean;
  matriculado: boolean;
};

export type ExerciseListResponse = {
  total: number;
  respondidos: number;
  acertos: number;
  pontuacao: number;
  aulasConcluidas: number;
  totalAulas: number;
  aulas: ExerciseListItem[];
};

export type ExerciseSummary = {
  total: number;
  respondidos: number;
  acertos: number;
  pontuacao: number;
  aulasConcluidas: number;
  totalAulas: number;
};
