import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        // Keep tests in dedicated package-level `test/` directories instead of
        // colocating loose `*.test.ts` files with production source. This makes the
        // production `src/` tree easier to scan and keeps build inputs separate from
        // test inputs.
        include: ["{apps,packages}/*/test/**/*.test.ts"],

        // Vitest transpiles tests for speed and does not type-check them during the
        // normal test run. The root `typecheck:test` script covers these files with
        // `tsc` so test code cannot drift from the TypeScript configuration.

        coverage: {
            // By default Vitest only reports coverage for files imported by tests.
            // Include all package/app source files so untested production modules are
            // visible in coverage reports instead of being silently omitted.
            include: ["{apps,packages}/*/src/**/*.ts"],
        },
    },
});
