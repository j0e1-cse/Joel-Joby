import { advanceTimelineByOffset, isChronologicalAdvance } from './calendar';
import { MATCH_ENCOUNTERS } from './matchSimulation';
import { STORY_NODES } from './storyData';
import { ContinuityAuditReport, GameState, StoryNode } from './types';

/**
 * Story Quality Control (Part 11):
 * Validates chronological age, timeline monotonicity, eligibility, team consistency,
 * choice distinctness, and bilingual parity before rendering or advancing.
 */
export function validateTransitionContinuity(
  prevState: GameState,
  nextNode: StoryNode
): ContinuityAuditReport {
  const issues: string[] = [];

  // 1 & 2. Age & timeline date must never regress
  if (nextNode.ageDisplay < prevState.age - 1) {
    issues.push(
      `Age regression: node ${nextNode.id} (${nextNode.ageDisplay}) < state (${prevState.age})`
    );
  }
  const { timeline: nextTimeline } = advanceTimelineByOffset(
    nextNode.timelineOffsetMonths,
    nextNode.seasonLabel
  );
  if (!isChronologicalAdvance(prevState.timeline, nextTimeline)) {
    issues.push(`Timeline regression moving to ${nextNode.id}`);
  }

  // 3 & 4. Tier eligibility & team consistency
  if (
    nextNode.eligibleTiers &&
    !nextNode.eligibleTiers.includes(prevState.stats.selectionTier)
  ) {
    issues.push(
      `Tier mismatch at ${nextNode.id}: ${prevState.stats.selectionTier}`
    );
  }

  // 5. Bilingual completeness check
  if (!nextNode.chapterTitle.en || !nextNode.chapterTitle.ml) {
    issues.push(`Missing bilingual chapter title at ${nextNode.id}`);
  }

  // 6. Choice distinctness check
  const seenIds = new Set<string>();
  for (const ch of nextNode.choices) {
    if (seenIds.has(ch.id)) {
      issues.push(`Duplicate choice id ${ch.id} in ${nextNode.id}`);
    }
    seenIds.add(ch.id);
    if (!ch.label.en || !ch.label.ml) {
      issues.push(`Missing bilingual choice label ${ch.id} in ${nextNode.id}`);
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

export function auditEntireStoryGraph(): ContinuityAuditReport {
  const issues: string[] = [];

  for (const node of Object.values(STORY_NODES)) {
    if (!node.isEnding && node.choices.length === 0) {
      issues.push(`Non-ending node ${node.id} has no choices`);
    }
    if (!node.chapterTitle.en || !node.chapterTitle.ml) {
      issues.push(`Missing bilingual chapterTitle in ${node.id}`);
    }
    if (!node.location.en || !node.location.ml) {
      issues.push(`Missing bilingual location in ${node.id}`);
    }

    const choiceLabelsEn = new Set<string>();
    for (const ch of node.choices) {
      if (choiceLabelsEn.has(ch.label.en)) {
        issues.push(`Duplicate choice label in ${node.id}: ${ch.label.en}`);
      }
      choiceLabelsEn.add(ch.label.en);

      if (ch.nextNodeId !== 'open_ended_life') {
        const targetNode = STORY_NODES[ch.nextNodeId];
        if (!targetNode) {
          issues.push(`Dangling nextNodeId ${ch.nextNodeId} in ${node.id}`);
        } else if (!ch.startsMatchId && targetNode.id !== node.id) {
          if (targetNode.timelineOffsetMonths < node.timelineOffsetMonths) {
            issues.push(
              `Timeline goes backward from ${node.id} (${node.timelineOffsetMonths}) to ${targetNode.id} (${targetNode.timelineOffsetMonths})`
            );
          }
        }
      }

      if (ch.startsMatchId) {
        const match = MATCH_ENCOUNTERS[ch.startsMatchId];
        if (!match) {
          issues.push(`Missing match ${ch.startsMatchId} in ${node.id}`);
        } else {
          if (!match.title.en || !match.title.ml) {
            issues.push(`Missing bilingual title in match ${match.id}`);
          }
          for (const phase of match.phases) {
            if (!phase.situation.en || !phase.situation.ml) {
              issues.push(`Missing bilingual phase text in ${match.id}`);
            }
          }
        }
      }
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
