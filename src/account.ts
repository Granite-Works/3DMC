import { queueLocalMail } from "./mail";
import { storedNameError } from "./projects";

/** A fictional identity stored only in this browser. */
export type LocalAccount = {
  displayName: string;
  email: string;
  age: number;
  parentalConsent: boolean;
  origin: "fictional-local";
};

const storageKey = "3dmc.account.v1";

export function accountError(input: {
  displayName: string;
  email: string;
  age: number;
  parentalConsent: boolean;
}): string | null {
  if (input.displayName.trim().length === 0) return "Enter a display name.";
  const nameError = storedNameError(input.displayName);
  if (nameError) return nameError;
  if (!input.email.endsWith("@example.com")) return "Use a fictional @example.com address.";
  if (input.email.trim().length > 80) return "An address can be at most 80 characters.";
  if (!Number.isInteger(input.age) || input.age < 0 || input.age > 120) return "Enter an age from 0 to 120.";
  if (input.age < 16 && !input.parentalConsent) return "Under 16 requires recorded parental consent.";
  return null;
}

export function readAccount(storage: Storage): LocalAccount | null {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalAccount>;
    if (parsed.origin !== "fictional-local") return null;
    if (typeof parsed.displayName !== "string" || typeof parsed.email !== "string") return null;
    if (typeof parsed.age !== "number" || typeof parsed.parentalConsent !== "boolean") return null;
    if (accountError({
      displayName: parsed.displayName,
      email: parsed.email,
      age: parsed.age,
      parentalConsent: parsed.parentalConsent,
    })) return null;
    return {
      displayName: parsed.displayName,
      email: parsed.email,
      age: parsed.age,
      parentalConsent: parsed.parentalConsent,
      origin: "fictional-local",
    };
  } catch {
    return null;
  }
}

export function createLocalAccount(
  storage: Storage,
  input: { displayName: string; email: string; age: number; parentalConsent: boolean },
  messageId: string,
): LocalAccount {
  const error = accountError(input);
  if (error) throw new Error(error);
  const account: LocalAccount = { ...input, displayName: input.displayName.trim(), origin: "fictional-local" };
  storage.setItem(storageKey, JSON.stringify(account));
  queueLocalMail(storage, {
    id: messageId,
    to: account.email,
    subject: "Local verification",
    body: "This message stayed in the browser outbox.",
  });
  return account;
}

export function deleteLocalAccount(storage: Storage): void {
  storage.removeItem(storageKey);
}
