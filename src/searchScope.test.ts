import { describe, expect, it } from "vitest";
import { coverageSentence, extendSearch } from "./searchScope";

describe("search scope", () => {
  it("keeps a fixed scope and adds only a newly visible cell", () => {
    expect(extendSearch(["saved"], ["saved", "cell-c"], "fixed")).toEqual({
      evaluated: ["saved"],
      added: [],
    });
    expect(extendSearch(["saved"], ["saved", "cell-c"], "viewport")).toEqual({
      evaluated: ["saved", "cell-c"],
      added: ["cell-c"],
    });
  });

  it("says when the defined fixture area is incomplete", () => {
    expect(coverageSentence(["saved"], ["saved", "cell-c"])).toBe(
      "Checked saved. The defined area is incomplete. This is not a world search.",
    );
    expect(coverageSentence(["saved", "cell-c"], ["saved", "cell-c"])).toBe(
      "Checked saved, cell-c. The defined area is covered. This is not a world search.",
    );
  });
});
