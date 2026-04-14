import { describe, expect, it } from "vitest";
import { unwrapResponse } from "../client";

describe("unwrapResponse", () => {
  it("returns empty array for non-objects", () => {
    expect(unwrapResponse(null)).toEqual([]);
    expect(unwrapResponse(undefined)).toEqual([]);
    expect(unwrapResponse("string")).toEqual([]);
  });

  it("prefers .response", () => {
    expect(
      unwrapResponse({ response: [{ id: 1 }], data: [{ id: 2 }] }),
    ).toEqual([{ id: 1 }]);
  });

  it("falls back to .data", () => {
    expect(unwrapResponse({ data: [{ id: 2 }] })).toEqual([{ id: 2 }]);
  });

  it("falls back to .results", () => {
    expect(unwrapResponse({ results: [{ id: 3 }] })).toEqual([{ id: 3 }]);
  });

  it("returns a raw array as-is", () => {
    expect(unwrapResponse([{ id: 4 }])).toEqual([{ id: 4 }]);
  });

  it("returns empty array when no known keys are present", () => {
    expect(unwrapResponse({ foo: "bar" })).toEqual([]);
  });
});
