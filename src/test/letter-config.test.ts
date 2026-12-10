import { describe, expect, it } from "vitest";

import { DEFAULT_LETTER, normalizeLetterConfig } from "@/lib/letter-config";

describe("letter configuration", () => {
  it("keeps Pelo Tempo Que Durar as the default song", () => {
    expect(DEFAULT_LETTER.songTitle).toBe("Pelo Tempo Que Durar");
    expect(DEFAULT_LETTER.songArtist).toBe("Marisa Monte");
  });

  it("limits the gallery to four photos", () => {
    const photos = Array.from({ length: 6 }, (_, index) => ({
      id: String(index),
      src: "data:image/jpeg;base64,photo",
      caption: "",
    }));

    expect(normalizeLetterConfig({ photos }).photos).toHaveLength(4);
  });

  it("rejects unsafe external music links", () => {
    const config = normalizeLetterConfig({ songUrl: "javascript:alert(1)" });

    expect(config.songUrl).toBe(DEFAULT_LETTER.songUrl);
  });

  it("clamps the amount of floating hearts", () => {
    expect(normalizeLetterConfig({ particleIntensity: 500 }).particleIntensity).toBe(100);
    expect(normalizeLetterConfig({ particleIntensity: 0 }).particleIntensity).toBe(15);
  });
});
