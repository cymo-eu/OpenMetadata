/**
 * Evaluates entity data completeness based on field presence and outputs quality bands.
 */
export interface DataCompletenessTask {
    config: CompletenessConfiguration;
    /**
     * Description of what this completeness check does
     */
    description?: string;
    /**
     * User-friendly display name for this node
     */
    displayName?:       string;
    input?:             string[];
    inputNamespaceMap?: InputNamespaceMap;
    /**
     * Unique name that identifies this node in the workflow
     */
    name: string;
    /**
     * Variables this node outputs for use in subsequent nodes
     */
    output?:  string[];
    subType?: string;
    type?:    string;
}

export interface CompletenessConfiguration {
    /**
     * List of entity field paths to evaluate. Supports dot notation for nested fields (e.g.,
     * 'owner.name', 'columns[].description')
     */
    fieldsToCheck: string[];
    /**
     * Define quality levels based on completeness scores. Bands are evaluated from highest to
     * lowest score.
     */
    qualityBands?: QualityBand[];
}

export interface QualityBand {
    /**
     * Minimum completeness percentage for this band
     */
    minimumScore: number;
    /**
     * Name for this quality band (e.g., 'gold', 'excellent', 'tier1')
     */
    name: string;
}

export interface InputNamespaceMap {
    relatedEntity: string;
}
