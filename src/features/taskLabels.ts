import { useEffect, useState } from 'react';
import { KNOWLEDGE_WORLDS, loadPublishedWorldTasks } from './knowledge/knowledgeContent';
import { THINKING_CATEGORIES, loadPublishedThinkingTasks } from './logic/thinkingContent';

const MAX_LABEL_LENGTH = 90;

function shorten(text: string) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > MAX_LABEL_LENGTH ? `${clean.slice(0, MAX_LABEL_LENGTH - 1).trimEnd()} …` : clean;
}

/**
 * Maps task IDs to a readable label (title, otherwise the beginning of the prompt).
 * Areas whose content cannot be loaded are skipped; their entries keep no label.
 */
export async function loadTaskLabels(): Promise<Map<string, string>> {
  const groups = await Promise.all([
    ...KNOWLEDGE_WORLDS.map((world) => loadPublishedWorldTasks(world).catch(() => [])),
    ...THINKING_CATEGORIES.map((category) => loadPublishedThinkingTasks(category).catch(() => [])),
  ]);
  const labels = new Map<string, string>();
  for (const task of groups.flat()) labels.set(task.id, shorten(task.title?.trim() || task.prompt));
  return labels;
}

/** Loads task labels once `enabled` becomes true (e.g. when a history dialog opens). */
export function useTaskLabels(enabled: boolean): Map<string, string> {
  const [labels, setLabels] = useState<Map<string, string>>(() => new Map());
  useEffect(() => {
    if (!enabled || labels.size > 0) return;
    let cancelled = false;
    loadTaskLabels().then((value) => { if (!cancelled) setLabels(value); });
    return () => { cancelled = true; };
  }, [enabled, labels.size]);
  return labels;
}
