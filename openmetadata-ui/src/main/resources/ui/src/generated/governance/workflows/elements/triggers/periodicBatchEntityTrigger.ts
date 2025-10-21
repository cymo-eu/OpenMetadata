/**
 * Periodic Batch Entity Trigger.
 */
export interface PeriodicBatchEntityTrigger {
    config?: TriggerConfiguration;
    output?: string[];
    type?:   string;
}

/**
 * Entity Event Trigger Configuration.
 */
export interface TriggerConfiguration {
    /**
     * Number of Entities to process at once.
     */
    batchSize?: number;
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
     * Search filters for entities. Can be a string (applied to all entity types) or an object
     * mapping entity types to their specific filters.
     */
    filters: FiltersObject | string;
    /**
     * Defines the schedule of the Periodic Trigger.
     */
    schedule: any[] | boolean | AppScheduleClass | number | number | null | string;
}

/**
 * Entity-specific filters with optional default
 */
export interface FiltersObject {
    /**
     * Default filter for entity types not explicitly configured
     */
    default?: string;
    [property: string]: string;
}

export interface AppScheduleClass {
    /**
     * Cron Expression in case of Custom scheduled Trigger
     */
    cronExpression?:  string;
    scheduleTimeline: ScheduleTimeline;
}

/**
 * This schema defines the Application ScheduleTimeline Options
 */
export enum ScheduleTimeline {
    Custom = "Custom",
    Daily = "Daily",
    Hourly = "Hourly",
    Monthly = "Monthly",
    None = "None",
    Weekly = "Weekly",
}
