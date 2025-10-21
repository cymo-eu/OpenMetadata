/**
 * Request body for performing field aggregations with optional top_hits sub-aggregation.
 */
export interface AggregationRequest {
    /**
     * Whether to include deleted documents.
     */
    deleted?: boolean;
    /**
     * Field name to aggregate on (typically a keyword field like service.displayName.keyword).
     */
    fieldName: string;
    /**
     * Filter value for the aggregation include clause.
     */
    fieldValue?: string;
    /**
     * Name of the index to aggregate on.
     */
    index?: string;
    /**
     * Query string to be sent to the search engine.
     */
    query?: string;
    /**
     * Size to limit the number of aggregation buckets returned.
     */
    size?: number;
    /**
     * List of fields to include from _source in the response (outside of top_hits).
     */
    sourceFields?: string[];
    /**
     * Optional top_hits sub-aggregation to fetch selected source fields per bucket.
     */
    topHits?: TopHits;
}

/**
 * Optional top_hits sub-aggregation to fetch selected source fields per bucket.
 */
export interface TopHits {
    /**
     * Number of top documents to return per bucket.
     */
    size?: number;
    /**
     * Field to sort the top hits on.
     */
    sortField?: string;
    /**
     * Sort order for top hits - asc or desc.
     */
    sortOrder?: SortOrder;
    [property: string]: any;
}

/**
 * Sort order for top hits - asc or desc.
 */
export enum SortOrder {
    Asc = "asc",
    Desc = "desc",
}
