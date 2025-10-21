/**
 * Response from notification template validation
 */
export interface NotificationTemplateValidationResponse {
    /**
     * Validation result for template body
     */
    templateBody?: FieldValidation;
    /**
     * Validation result for template subject
     */
    templateSubject?: FieldValidation;
}

/**
 * Validation result for template body
 *
 * Validation result for a template field
 *
 * Validation result for template subject
 */
export interface FieldValidation {
    /**
     * Error message if validation failed
     */
    error?: string;
    /**
     * Whether the field validation passed
     */
    passed: boolean;
}
