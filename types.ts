
export type DieType = 'd4' | 'd6' | 'd8' | 'd10' | 'd12' | 'd20';

export const ALL_DICE: DieType[] = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20'];

export type DiceCounts = Record<DieType, number>;

export interface AllRollResults {
  total: number;
  breakdown: Partial<Record<DieType, number[]>>;
}
