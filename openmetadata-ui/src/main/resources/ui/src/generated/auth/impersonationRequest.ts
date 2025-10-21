/**
 * Request to generate an impersonation token for a bot to act on behalf of a user
 */
export interface ImpersonationRequest {
    /**
     * Token expiry in seconds (default 3600, max 86400)
     */
    expirySeconds?: number;
    /**
     * Username of the user to impersonate
     */
    targetUser: string;
}
