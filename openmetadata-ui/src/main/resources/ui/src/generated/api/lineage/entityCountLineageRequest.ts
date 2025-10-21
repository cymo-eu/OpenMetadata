/**
 * Request schema for getting lineage with entity count based pagination
 */
export interface EntityCountLineageRequest {
    /**
     * Direction of lineage traversal (upstream or downstream)
     */
    direction: LineageDirection;
    /**
     * Entity Fqn to search lineage
     */
    fqn: string;
    /**
     * Starting offset for pagination (0-based)
     */
    from?: number;
    /**
     * Include deleted entities
     */
    includeDeleted?: boolean;
    /**
     * Include source fields
     */
    includeSourceFields?: string[];
    /**
     * Connected Via
     */
    isConnectedVia?: boolean;
    /**
     * Maximum depth to traverse in the specified direction
     */
    maxDepth?: number;
    /**
     * Filter entities by specific node depth level. Negative values for upstream (e.g., -1,
     * -2), positive for downstream (1, 2), 0 for root entity
     */
    nodeDepth?: number;
    /**
     * Query Filter
     */
    queryFilter?: string;
    /**
     * Number of entities to return in this page
     */
    size?: number;
}

/**
 * Direction of lineage traversal (upstream or downstream)
 *
 * Lineage Direction Schema.
 */
export enum LineageDirection {
    Downstream = "Downstream",
    Upstream = "Upstream",
}
