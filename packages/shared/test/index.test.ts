import { describe, expect, it } from "vitest";
import { createGreeting } from "../src/index.js";

describe("createGreeting", () => {
    it("creates a greeting", () => {
        expect(createGreeting("world")).toBe("Hello, world!");
    });
});
