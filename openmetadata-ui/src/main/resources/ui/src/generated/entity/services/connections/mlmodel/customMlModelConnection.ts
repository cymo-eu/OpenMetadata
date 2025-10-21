/**
 * Custom MlModel Service connection to build a source that is not supported by OpenMetadata
 * yet.
 */
export interface CustomMlModelConnection {
    connectionOptions?: { [key: string]: string };
    /**
     * Regex to only fetch MlModels with names matching the pattern.
     */
    mlModelFilterPattern?: FilterPattern;
    /**
     * Source Python Class Name to instantiated by the ingestion workflow
     */
    sourcePythonClass?:          string;
    supportsMetadataExtraction?: boolean;
    /**
     * Custom Ml model service type
     */
    type: ServiceType;
    [property: string]: any;
}

/**
 * Regex to only fetch MlModels with names matching the pattern.
 *
 * Regex to only fetch entities that matches the pattern.
 */
export interface FilterPattern {
    /**
     * List of strings/regex patterns to match and exclude only database entities that match.
     */
    excludes?: string[];
    /**
     * List of strings/regex patterns to match and include only database entities that match.
     */
    includes?: string[];
}

/**
 * Custom Ml model service type
 */
export enum ServiceType {
    CustomMlModel = "CustomMlModel",
}
