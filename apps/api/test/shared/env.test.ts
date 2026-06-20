import { describe, expect, it } from "vitest";

import { parseEnv } from "../../src/shared/env.js";

const validEnvironment = {
    NEO4J_PASSWORD: "password",
    NEO4J_URI: "neo4j://localhost:7687",
    NEO4J_USERNAME: "neo4j",
};

describe("parseEnv", () => {
    it("parses a valid environment", () => {
        const result = parseEnv(validEnvironment);

        expect(result).toEqual({
            env: {
                neo4jDatabase: "neo4j",
                neo4jPassword: "password",
                neo4jUri: "neo4j://localhost:7687",
                neo4jUsername: "neo4j",
                nodeEnv: "production",
            },
            ok: true,
        });
    });

    it("uses a custom Neo4j database when provided", () => {
        const result = parseEnv({
            ...validEnvironment,
            NEO4J_DATABASE: "company",
        });

        expect(result.ok).toBe(true);
        if (result.ok) {
            expect(result.env.neo4jDatabase).toBe("company");
        }
    });

    it("defaults the Neo4j database when it is empty", () => {
        const result = parseEnv({
            ...validEnvironment,
            NEO4J_DATABASE: "",
        });

        expect(result.ok).toBe(true);
        if (result.ok) {
            expect(result.env.neo4jDatabase).toBe("neo4j");
        }
    });

    it("fails when required variables are missing", () => {
        const result = parseEnv({});

        expect(result.ok).toBe(false);
    });

    it("fails when required variables are empty", () => {
        const result = parseEnv({
            ...validEnvironment,
            NEO4J_URI: "",
        });

        expect(result.ok).toBe(false);
    });

    it("fails when required variables are whitespace", () => {
        const result = parseEnv({
            ...validEnvironment,
            NEO4J_URI: "   ",
        });

        expect(result.ok).toBe(false);
    });
});
