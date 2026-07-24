import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("merges conditional Tailwind classes and resolves conflicts", () => {
    expect(cn("px-2", false && "hidden", "px-4", { block: true })).toBe(
      "px-4 block",
    );
  });
});
