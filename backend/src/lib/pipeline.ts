// Fila diária (docs/spec/features/pipeline-diario.md, ADR-12). Lógica pura: sem Prisma, sem relógio implícito.
export type PlanCandidate = { jobId: string; score: number; ignored: boolean; duplicateOfId: string | null; hasApplication: boolean; date?: Date | null };
export const DEFAULT_TARGET = 30;

/** Meta diária a partir de env; valor ausente ou inválido cai no padrão (RB-PD-4). */
export function dailyTarget(raw: string | undefined): number {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : DEFAULT_TARGET;
}

/** Chave do dia no fuso do servidor, usada em `notes: "fila YYYY-MM-DD"`. */
export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const queueNote = (d: Date) => `fila ${dayKey(d)}`;

/**
 * Seleciona as vagas da fila de hoje (RB-PD-2): só score >= minScore, não ignoradas, sem duplicata, sem Application;
 * ordem score desc, depois mais recente, depois jobId (determinístico). Vagas abertas = target - aplicadas hoje - já na fila pendente.
 */
export function selectForPlan(candidates: PlanCandidate[], opts: { target: number; appliedToday: number; queuedToday?: number; minScore: number }): PlanCandidate[] {
  const slots = Math.max(0, opts.target - opts.appliedToday - (opts.queuedToday ?? 0));
  return candidates
    .filter(c => c.score >= opts.minScore && !c.ignored && c.duplicateOfId === null && !c.hasApplication)
    .sort((a, b) => b.score - a.score || (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0) || a.jobId.localeCompare(b.jobId))
    .slice(0, slots);
}
