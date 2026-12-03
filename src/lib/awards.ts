import { awards, AWARD_FILTERS } from '../data/awards';
import type { Award, FilterOption } from '../types';

export const getAwards = (): Award[] => awards;

export function getAwardFilters(list: Award[] = awards): FilterOption[] {
  return AWARD_FILTERS.map((f) => ({ ...f, count: list.filter((a) => a.type === f.value).length }));
}
