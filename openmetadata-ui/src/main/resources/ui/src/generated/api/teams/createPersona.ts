/**
 * Persona entity
 */
export interface CreatePersona {
    /**
     * When true, this persona is the system-wide default persona that will be applied to users
     * who don't have any persona assigned or no default persona set.
     */
    default?: boolean;
    /**
     * Optional description of the team.
     */
    description?: string;
    /**
     * Optional name used for display purposes. Example 'Data Steward'.
     */
    displayName?: string;
    /**
     * Fully qualified names of the domains the Persona belongs to.
     */
    domains?: string[];
    name:     string;
    /**
     * Optional IDs of users that are going to assign a Persona.
     */
    users?: string[];
}
