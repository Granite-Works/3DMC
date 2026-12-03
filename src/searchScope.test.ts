import { describe, expect, it } from "vitest";
import { extendSearch } from "./searchScope";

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
});
