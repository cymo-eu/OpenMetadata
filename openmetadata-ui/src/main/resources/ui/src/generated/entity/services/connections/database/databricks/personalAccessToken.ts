/**
 * Personal Access Token authentication for Databricks.
 */
export interface PersonalAccessToken {
    /**
     * Generated Personal Access Token for Databricks workspace authentication. This token is
     * created from User Settings -> Developer -> Access Tokens in your Databricks workspace.
     */
    token: string;
}
