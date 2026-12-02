/** A message that stays on this browser. Nothing is sent to a provider. */

export type LocalMessage = {
  id: string;
  to: string;
  subject: string;
  body: string;
};

const storageKey = "3dmc.outbox.v1";

export function readOutbox(storage: Storage): LocalMessage[] {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const message = item as Partial<LocalMessage>;
      if (typeof message.id !== "string" || typeof message.to !== "string") return [];
      if (typeof message.subject !== "string" || typeof message.body !== "string") return [];
      return [{ id: message.id, to: message.to, subject: message.subject, body: message.body }];
    });
  } catch {
    return [];
  }
}

export function queueLocalMail(storage: Storage, message: LocalMessage): void {
  const next = [...readOutbox(storage), message];
  storage.setItem(storageKey, JSON.stringify(next));
}
