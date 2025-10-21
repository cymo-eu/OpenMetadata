/**
 * Query Runner Request
 */
export interface QueryRunnerRequest {
    /**
     * Type of the connection to test such as Snowflake, MySQL, Looker, etc.
     */
    connectionType?: string;
    /**
     * Optional value of the ingestion runner name responsible for running the test
     */
    ingestionRunner?: string;
    /**
     * Query to be executed.
     */
    query?: string;
    /**
     * Optional value that identifies this service name.
     */
    serviceName?: string;
    /**
     * Optional value to indicate if the query should be transpiled.
     */
    transpile?: boolean;
}
