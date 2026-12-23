import { describe, expect, it } from "vitest";
import manifest from "@tidelume/tokens/manifest.json";

describe("token manifest consumed by the showcase", () => {
  const tokens = (manifest as { tokens: Array<{ path: string; light: unknown; dark: unknown; cssVar: string }> }).tokens;

  it("contains the documented count and unique variable names", () => {
    expect(tokens).toHaveLength(333);
    expect(new Set(tokens.map((token) => token.cssVar)).size).toBe(tokens.length);
  });

  it("keeps the core glass and typography variables available", () => {
    const vars = new Set(tokens.map((token) => token.cssVar));
    expect(vars.has("--tl-color-glass-fill")).toBe(true);
    expect(vars.has("--tl-blur-glass-md")).toBe(true);
    expect(vars.has("--tl-component-playback-bar-radius")).toBe(true);
    expect(vars.has("--tl-color-text-primary")).toBe(true);
  });
});
