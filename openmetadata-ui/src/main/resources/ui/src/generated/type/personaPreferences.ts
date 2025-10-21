/**
 * User-specific preferences for a persona that override default persona UI customization.
 * These are limited customizations that users can apply to personalize their experience
 * while still inheriting the base persona configuration.
 */
export interface PersonaPreferences {
    /**
     * User's personal customizations for the landing page.
     */
    landingPageSettings?: LandingPageSettings;
    /**
     * UUID of the persona these preferences belong to.
     */
    personaId: string;
    /**
     * Name of the persona for quick reference and linking.
     */
    personaName: string;
}

/**
 * User's personal customizations for the landing page.
 */
export interface LandingPageSettings {
    /**
     * Custom header background color for the landing page.
     */
    headerColor?: string;
    /**
     * Reference to a custom header background image (reserved for future use).
     */
    headerImage?: string;
}
