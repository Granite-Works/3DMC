import { describe, expect, it } from "vitest";
import { accountError, createLocalAccount, deleteLocalAccount, readAccount } from "./account";
import { queueLocalMail, readOutbox, removeLocalMessage } from "./mail";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    clear() {
      values.clear();
    },
    getItem(key: string) {
      return values.get(key) ?? null;
    },
    key(index: number) {
      return [...values.keys()][index] ?? null;
    },
    removeItem(key: string) {
      values.delete(key);
    },
    setItem(key: string, value: string) {
      values.set(key, value);
    },
  };
}

describe("local fictional account", () => {
  it("rejects a real-looking address and an under-16 account without consent", () => {
    expect(accountError({ displayName: "Ada", email: "ada@gmail.com", age: 20, parentalConsent: false }))
      .toBe("Use a fictional @example.com address.");
    expect(accountError({ displayName: "Ada", email: "ada@example.com", age: 12, parentalConsent: false }))
      .toBe("Under 16 requires recorded parental consent.");
    expect(accountError({ displayName: "a".repeat(81), email: "ada@example.com", age: 20, parentalConsent: false }))
      .toBe("A name can be at most 80 characters.");
    expect(accountError({ displayName: "Ada", email: `${"a".repeat(69)}@example.com`, age: 20, parentalConsent: false }))
      .toBe("An address can be at most 80 characters.");
  });

  it("stores a fictional account and a local outbox message", () => {
    const storage = memoryStorage();
    const account = createLocalAccount(storage, {
      displayName: "Ada",
      email: "ada@example.com",
      age: 16,
      parentalConsent: false,
    }, "msg-1");
    expect(readAccount(storage)).toEqual(account);
    expect(readOutbox(storage)).toEqual([{
      id: "msg-1",
      to: "ada@example.com",
      subject: "Local verification",
      body: "This message stayed in the browser outbox.",
    }]);
    deleteLocalAccount(storage);
    expect(readAccount(storage)).toBeNull();
    expect(readOutbox(storage)).toHaveLength(1);
    expect(removeLocalMessage(storage, "missing")).toHaveLength(1);
    expect(removeLocalMessage(storage, "msg-1")).toEqual([]);
    expect(readOutbox(storage)).toEqual([]);
    storage.setItem("3dmc.outbox.v1", JSON.stringify([{
      id: "long",
      to: "ada@example.com",
      subject: "Local verification",
      body: "a".repeat(81),
    }]));
    expect(readOutbox(storage)).toEqual([]);
    queueLocalMail(storage, {
      id: "long-subject",
      to: "ada@example.com",
      subject: "a".repeat(81),
      body: "Kept.",
    });
    expect(readOutbox(storage)).toEqual([]);
  });
});
