import { CricketRole, FamilyBackground, PlayerAttributes, StateEffect } from './types';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function getBaseAttributes(
  background: FamilyBackground,
  role: CricketRole
): PlayerAttributes {
  const base: PlayerAttributes = {
    technique: 38,
    temperament: 36,
    power: 34,
    bowling: 30,
    fitness: 54,
    fatigue: 12,
    academics: 58,
    morale: 64,
    reputation: 12,
    finances: 3500,
  };

  if (background === 'WorkingClass') {
    base.fitness += 10;
    base.temperament += 6;
    base.academics -= 6;
    base.finances = 1800;
  } else if (background === 'AcademicFamily') {
    base.academics += 16;
    base.temperament += 5;
    base.finances = 5200;
  } else if (background === 'CricketLegacy') {
    base.technique += 8;
    base.reputation += 10;
    base.finances = 3900;
  }

  if (role === 'OpeningBatter') {
    base.technique += 8;
    base.temperament += 6;
  } else if (role === 'MiddleOrder') {
    base.power += 7;
    base.temperament += 5;
  } else if (role === 'FastBowler') {
    base.bowling += 16;
    base.fitness += 6;
    base.power += 4;
  } else if (role === 'SpinAllRounder') {
    base.bowling += 10;
    base.technique += 4;
    base.temperament += 5;
  }

  return {
    technique: clamp(base.technique, 0, 100),
    temperament: clamp(base.temperament, 0, 100),
    power: clamp(base.power, 0, 100),
    bowling: clamp(base.bowling, 0, 100),
    fitness: clamp(base.fitness, 0, 100),
    fatigue: clamp(base.fatigue, 0, 100),
    academics: clamp(base.academics, 0, 100),
    morale: clamp(base.morale, 0, 100),
    reputation: clamp(base.reputation, 0, 100),
    finances: Math.max(0, base.finances),
  };
}

export function applyAttributeDeltas(
  current: PlayerAttributes,
  effect: StateEffect
): PlayerAttributes {
  return {
    technique: clamp(current.technique + (effect.technique ?? 0), 0, 100),
    temperament: clamp(current.temperament + (effect.temperament ?? 0), 0, 100),
    power: clamp(current.power + (effect.power ?? 0), 0, 100),
    bowling: clamp(current.bowling + (effect.bowling ?? 0), 0, 100),
    fitness: clamp(current.fitness + (effect.fitness ?? 0), 0, 100),
    fatigue: clamp(current.fatigue + (effect.fatigue ?? 0), 0, 100),
    academics: clamp(current.academics + (effect.academics ?? 0), 0, 100),
    morale: clamp(current.morale + (effect.morale ?? 0), 0, 100),
    reputation: clamp(current.reputation + (effect.reputation ?? 0), 0, 100),
    finances: Math.max(0, current.finances + (effect.finances ?? 0)),
  };
}
