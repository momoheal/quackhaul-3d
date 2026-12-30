import type { CharacterId } from './data';
import type { RaidResult } from './game';

export type RescueId = Exclude<CharacterId, 'duck'>;
export interface RescueSpot { characterId: RescueId; x: number; y: number }
export interface RescueBuddy extends RescueSpot {
  hp: number; maxHp: number;
  rescued: boolean; progress: number; angle: number; aimAngle: number; walk: number; cooldown: number; ammo: number;
  reload: number; kick: number; stuck: number;
  hauntReliefAt?: number;
  /** Temporary escorts do not alter the permanent roster. */
  unlocksCharacter?: boolean;
}

export const RESCUE_HP = 48;
export const RESCUE_SECONDS = 1.85;
export const RESCUE_RANGE = 72;
export const RESCUE_KITS: Record<RescueId, { weapon: string; title?: string; buckshot?: boolean }> = {
  pilot: { weapon:'mp9' },
  tank: { weapon:'s12k' },
  scout: { weapon:'revolver' },
  hamster: { weapon:'mp9' },
  rabbit: { weapon:'magnum', title:'霰弹左轮', buckshot:true },
  gull: { weapon:'sniper' },
  chick: { weapon:'lmg' },
};

export const ALL_RESCUE_IDS: readonly RescueId[] = Object.keys(RESCUE_KITS) as RescueId[];

/** True once every rescuable partner has been rescued and unlocked. */
export function allPartnersRescued(unlocked: readonly CharacterId[]): boolean {
  return ALL_RESCUE_IDS.every((id) => unlocked.includes(id));
}

/** Whether a map should place a trapped rescue partner for this deployment. */
export function shouldSpawnRescue(rescue: RescueSpot | undefined, unlocked: readonly CharacterId[]): boolean {
  return !!rescue && !allPartnersRescued(unlocked) && !unlocked.includes(rescue.characterId);
}

// The live map supplies one buddy. Normalize completed results without a second roster.
export function rescuedIds(record?: RescueId | RescueId[]): RescueId[] {
  return Array.isArray(record) ? [...new Set(record)] : record ? [record] : [];
}

/** Only a named, permanent recruit who reached extraction changes the roster. */
export function extractedRoster(current: CharacterId[], result: Pick<RaidResult,
  'mode' | 'training' | 'outcome' | 'extraction' | 'rescuedCharacter' | 'rescueUnlock'>): CharacterId[] {
  if (result.mode !== 'raid' || result.training || result.outcome !== 'extract' || !result.extraction || result.rescueUnlock !== true)
    return current;
  const recruits = rescuedIds(result.rescuedCharacter).filter(id =>
    Object.prototype.hasOwnProperty.call(RESCUE_KITS, id) && !current.includes(id));
  return recruits.length ? [...current, ...recruits] : current;
}
