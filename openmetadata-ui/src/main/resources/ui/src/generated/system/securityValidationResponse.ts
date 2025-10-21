/**
 * Response for security configuration validation
 */
export interface SecurityValidationResponse {
    /**
     * List of field errors (only present when status is 'failed')
     */
    errors?: FieldError[];
    /**
     * Overall validation status (success/failed)
     */
    status: Status;
}

export interface FieldError {
    /**
     * Concise error message for display under form field
     */
    error: string;
    /**
     * Field path that has the error (e.g.,
     * 'authenticationConfiguration.oidcConfiguration.clientId')
     */
    field: string;
}

/**
 * Overall validation status (success/failed)
 */
export enum Status {
    Failed = "failed",
    Success = "success",
}
