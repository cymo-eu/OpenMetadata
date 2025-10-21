/**
 * SCIM configuration for automatic provisioning through identity providers like Azure AD or
 * Okta.
 */
export interface ScimConfiguration {
    /**
     * Whether SCIM provisioning is enabled.
     */
    enabled?: boolean;
    /**
     * The name of the identity provider for SCIM (e.g., azure, okta).
     */
    identityProvider?: string;
}
