/**
 * Configuration for the AutoPilot Application.
 */
export interface AutoPilotAppConfig {
    /**
     * Whether the AutoPilot Workflow should be active or not.
     */
    active: boolean;
    /**
     * Service Entity Link for which to trigger the application.
     */
    entityLink?: string;
    /**
     * Application Type
     */
    type?: AutoPilotAppType;
}

/**
 * Application Type
 *
 * Application type.
 */
export enum AutoPilotAppType {
    AutoPilotApplication = "AutoPilotApplication",
}
