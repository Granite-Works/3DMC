/** A message that stays on this browser. Nothing is sent to a provider. */

export type LocalMessage = {
  id: string;
  to: string;
  subject: string;
  body: string;
};

const storageKey = "3dmc.outbox.v1";
const maximumStoredMessageLength = 80;

/** A longer subject or body is not kept. Nothing is sent. */
export function messageTextError(value: string): string | null {
  if (value.trim().length > maximumStoredMessageLength) return "A message can be at most 80 characters.";
  return null;
}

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
      if (messageTextError(message.subject) || messageTextError(message.body)) return [];
      return [{ id: message.id, to: message.to, subject: message.subject, body: message.body }];
    });
  } catch {
    return [];
  }
}

export function queueLocalMail(storage: Storage, message: LocalMessage): void {
  if (messageTextError(message.subject) || messageTextError(message.body)) return;
  const next = [...readOutbox(storage), message];
  storage.setItem(storageKey, JSON.stringify(next));
}

/** Removes one local message. An unknown id leaves the list. Nothing is sent. */
export function removeLocalMessage(storage: Storage, id: string): LocalMessage[] {
  const next = readOutbox(storage).filter((message) => message.id !== id);
  storage.setItem(storageKey, JSON.stringify(next));
  return next;
}
