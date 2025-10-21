/**
 * Request to validate a notification template
 */
export interface NotificationTemplateValidationRequest {
    /**
     * The template body to validate
     */
    templateBody: string;
    /**
     * The template subject line to validate
     */
    templateSubject: string;
}
