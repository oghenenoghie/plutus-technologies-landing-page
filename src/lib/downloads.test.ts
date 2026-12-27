import { describe, expect, it } from "vitest";
import { parseDownloads } from "./downloads";

const OFF = { windows: false, mac: false, linux: false, any: false };

describe("desktop downloads", () => {
  it("follows each switch on its own", () => {
    expect(parseDownloads({ available: { "plutus-windows": true, "plutus-mac": false } })).toEqual({ ...OFF, windows: true, any: true });
  });
  it("is off when all are off, or the answer is not usable", () => {
    for (const data of [{ available: { "plutus-windows": false } }, null, {}, "x", { available: { "plutus-windows": "true" } }]) {
      expect(parseDownloads(data)).toEqual(OFF);
    }
  });
});
