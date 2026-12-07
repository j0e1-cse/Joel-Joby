import {
  buildCompactCareerSummary,
  validateAIEventPayload,
  validateCustomActionInterpretation,
} from './aiSchema';
import { interpretCustomActionLocally } from './decisionEngine';
import { generateDeterministicNextEvent } from './eventScheduler';
import {
  CustomActionInterpretation,
  DynamicLifeEvent,
  GameState,
} from './types';

export interface NextEventFetchResult {
  event: DynamicLifeEvent;
  fromAI: boolean;
}

export interface CustomActionFetchResult {
  interpretation: CustomActionInterpretation;
  fromAI: boolean;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function requestNextLifeEvent(
  state: GameState
): Promise<NextEventFetchResult> {
  const summary = buildCompactCareerSummary(state);

  try {
    const res = await fetchWithTimeout('/api/narrative/next-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary, stateSnapshot: state }),
    });

    if (!res.ok) {
      return {
        event: generateDeterministicNextEvent(state),
        fromAI: false,
      };
    }

    const payload = (await res.json()) as { event?: unknown };
    const validated = validateAIEventPayload(payload?.event, state);
    if (validated.valid && validated.data) {
      return { event: validated.data, fromAI: true };
    }
  } catch {
    // Network, timeout, or upstream failure safely falls back to local deterministic scheduler
  }

  return {
    event: generateDeterministicNextEvent(state),
    fromAI: false,
  };
}

export async function requestCustomActionInterpretation(
  state: GameState,
  rawActionText: string
): Promise<CustomActionFetchResult> {
  const summary = buildCompactCareerSummary(state);

  try {
    const res = await fetchWithTimeout('/api/narrative/interpret-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ summary, rawActionText }),
    });

    if (!res.ok) {
      return {
        interpretation: interpretCustomActionLocally(state, rawActionText),
        fromAI: false,
      };
    }

    const payload = (await res.json()) as { interpretation?: unknown };
    const validated = validateCustomActionInterpretation(payload?.interpretation);
    if (validated.valid && validated.data) {
      return { interpretation: validated.data, fromAI: true };
    }
  } catch {
    // Fallback cleanly to deterministic interpreter
  }

  return {
    interpretation: interpretCustomActionLocally(state, rawActionText),
    fromAI: false,
  };
}
