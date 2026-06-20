import { createGreeting } from "@neo4j-org-chart/shared";

import { checkDatabaseHealth, formatDatabaseHealthError } from "./shared/db.js";
import { formatEnvError, parseEnv } from "./shared/env.js";

export async function runApp(): Promise<void> {
    const envResult = parseEnv(process.env);

    if (!envResult.ok) {
        console.error(formatEnvError(envResult.error));
        process.exit(1);
    }

    const databaseHealthResult = await checkDatabaseHealth({
        database: envResult.env.neo4jDatabase,
        password: envResult.env.neo4jPassword,
        uri: envResult.env.neo4jUri,
        username: envResult.env.neo4jUsername,
    });

    if (!databaseHealthResult.ok) {
        console.error(formatDatabaseHealthError(databaseHealthResult.error));
        process.exit(1);
    }

    console.log(createGreeting("organizational chart"));
    console.log(
        `Connected to Neo4j database ${envResult.env.neo4jDatabase} at ${envResult.env.neo4jUri}`,
    );
}
