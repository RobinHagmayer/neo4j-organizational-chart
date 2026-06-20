import * as z from "zod";

const requiredString = z.string().trim().min(1);

const emptyStringToUndefined = (value: unknown) => {
    if (typeof value === "string" && value.trim() === "") {
        return undefined;
    }

    return value;
};

const EnvSchema = z
    .object({
        NEO4J_DATABASE: z.preprocess(emptyStringToUndefined, requiredString.default("neo4j")),
        NEO4J_PASSWORD: requiredString,
        NEO4J_URI: requiredString,
        NEO4J_USERNAME: requiredString,
        NODE_ENV: z.enum(["development", "production", "test"]).default("production"),
    })
    .transform((env) => ({
        neo4jDatabase: env.NEO4J_DATABASE,
        neo4jPassword: env.NEO4J_PASSWORD,
        neo4jUri: env.NEO4J_URI,
        neo4jUsername: env.NEO4J_USERNAME,
        nodeEnv: env.NODE_ENV,
    }));

export type Env = z.infer<typeof EnvSchema>;

export type EnvResult = { env: Env; ok: true } | { error: z.ZodError; ok: false };

export function parseEnv(environment: NodeJS.ProcessEnv): EnvResult {
    const result = EnvSchema.safeParse(environment);

    if (!result.success) {
        return { error: result.error, ok: false };
    }

    return { env: result.data, ok: true };
}

export function formatEnvError(error: z.ZodError): string {
    return `Invalid environment configuration:\n${z.prettifyError(error)}`;
}
