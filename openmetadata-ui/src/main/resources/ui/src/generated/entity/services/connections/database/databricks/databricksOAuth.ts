/**
 * OAuth2 Machine-to-Machine authentication using Service Principal credentials for
 * Databricks.
 */
export interface DatabricksOAuth {
    /**
     * Service Principal Application ID created in your Databricks Account Console for OAuth
     * Machine-to-Machine authentication.
     */
    clientId: string;
    /**
     * OAuth Secret generated for the Service Principal in Databricks Account Console. Used for
     * secure OAuth2 authentication.
     */
    clientSecret: string;
}
