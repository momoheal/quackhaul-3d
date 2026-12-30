import type { SaveData } from './storage';

/** Only the first unstarted campaign; old saves, debug sessions and trained
 * players keep their established preparation flow. No new save schema. */
export function quickStartAvailable(s: SaveData): boolean {
  return s.raids === 0 && s.firstRun && s.originPending && !s.originWake &&
    !s.debugMode && !s.trainingCompleted && !s.trainingSkipped &&
    s.linearClears.length === 0 && s.originClears.length === 0 &&
    s.characterId === 'duck' && s.unlockedCharacters.length === 1;
}
