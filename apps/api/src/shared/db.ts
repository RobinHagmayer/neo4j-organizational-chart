import neo4j from "neo4j-driver";

export type Neo4jConnectionInfo = {
    database: string;
    password: string;
    uri: string;
    username: string;
};

export type DatabaseHealthResult = { ok: true } | { error: unknown; ok: false };

export async function checkDatabaseHealth(
    connectionInfo: Neo4jConnectionInfo,
): Promise<DatabaseHealthResult> {
    const driver = neo4j.driver(
        connectionInfo.uri,
        neo4j.auth.basic(connectionInfo.username, connectionInfo.password),
    );

    try {
        await driver.verifyConnectivity({ database: connectionInfo.database });

        return { ok: true };
    } catch (error) {
        return { error, ok: false };
    } finally {
        await driver.close();
    }
}

export function formatDatabaseHealthError(error: unknown): string {
    if (error instanceof Error) {
        return `Could not connect to Neo4j: ${error.message}`;
    }

    return "Could not connect to Neo4j.";
}
