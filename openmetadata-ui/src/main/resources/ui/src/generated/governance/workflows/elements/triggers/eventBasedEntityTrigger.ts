/**
 * Event Based Entity Trigger.
 */
export interface EventBasedEntityTrigger {
    config?: TriggerConfiguration;
    output?: string[];
    type?:   string;
}

/**
 * Entity Event Trigger Configuration.
 */
export interface TriggerConfiguration {
    /**
     * Deprecated: Single entity type for which workflow should be triggered. Use 'entityTypes'
     * for multiple types.
     */
    entityType?: string;
    /**
     * Array of Entity Types for which this workflow should be triggered. Supports multiple
     * entity types in one workflow.
     */
    entityTypes?: string[];
    /**
     * Select the events that should trigger this workflow
     */
    events: Event[];
    /**
     * Select fields that should not trigger the workflow if only them are modified.
     */
    exclude?: string[];
    /**
     * JSON Logic expression to determine if the workflow should be triggered. Can be a string
     * (applied to all entity types) or an object mapping entity types to their specific filters.
     */
    filter?: FilterConditionObject | string;
}

/**
 * Event for which it should be triggered.
 */
export enum Event {
    Created = "Created",
    Updated = "Updated",
}

/**
 * Entity-specific filters with optional default
 */
export interface FilterConditionObject {
    /**
     * Default filter for entity types not explicitly configured
     */
    default?: string;
    [property: string]: string;
}
