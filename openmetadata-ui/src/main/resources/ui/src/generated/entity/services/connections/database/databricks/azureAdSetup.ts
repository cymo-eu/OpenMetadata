/**
 * Azure Active Directory authentication for Azure Databricks workspaces using Service
 * Principal.
 */
export interface AzureAdSetup {
    /**
     * Azure Service Principal Application (client) ID registered in your Azure Active Directory.
     */
    azureClientId: string;
    /**
     * Azure Service Principal client secret created in Azure AD for authentication.
     */
    azureClientSecret: string;
    /**
     * Azure Active Directory Tenant ID where your Service Principal is registered.
     */
    azureTenantId: string;
}
