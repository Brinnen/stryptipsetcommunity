import { describe, expect, it } from "vitest";
import { extractTipsenPreloadedState } from "../extract-state";

describe("extractTipsenPreloadedState", () => {
  it("returns null when the marker is missing", () => {
    expect(extractTipsenPreloadedState("<html>no marker</html>")).toBeNull();
  });

  it("extracts a valid JSON object following the marker", () => {
    const html = `<script>_svs.tipsen.data.preloadedState={"foo":1,"bar":"baz"};</script>`;
    expect(extractTipsenPreloadedState(html)).toEqual({ foo: 1, bar: "baz" });
  });

  it("handles braces inside string values", () => {
    const html = `_svs.tipsen.data.preloadedState={"label":"Liverpool } - { Fulham","n":2};`;
    expect(extractTipsenPreloadedState(html)).toEqual({
      label: "Liverpool } - { Fulham",
      n: 2,
    });
  });

  it("handles escaped quotes inside strings", () => {
    const html = `_svs.tipsen.data.preloadedState={"name":"O\\"Brien","id":9};`;
    expect(extractTipsenPreloadedState(html)).toEqual({ name: 'O"Brien', id: 9 });
  });

  it("handles nested objects and arrays", () => {
    const payload = {
      Draws: {
        ids: ["1"],
        entities: { "1": { nested: { arr: [{ k: "}" }, { k: "{" }] } } },
      },
    };
    const html = `x=1;_svs.tipsen.data.preloadedState=${JSON.stringify(payload)};y=2`;
    expect(extractTipsenPreloadedState(html)).toEqual(payload);
  });

  it("returns null when the value after the marker is not an object", () => {
    const html = `_svs.tipsen.data.preloadedState=null;`;
    expect(extractTipsenPreloadedState(html)).toBeNull();
  });
});
