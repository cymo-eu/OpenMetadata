/**
 * A general object to hold any object.
 */
export interface NodeInformation {
    /**
     * Entity object.
     */
    entity?: any;
    /**
     * Depth of the node from the root entity in the lineage graph. Root entity has depth 0, its
     * immediate upstream/downstream entities have depth 1, and so on.
     */
    nodeDepth?: number;
    paging?:    LayerPaging;
    [property: string]: any;
}

/**
 * Type used for cursor based pagination information in GET list responses.
 */
export interface LayerPaging {
    /**
     * Count of entities downstream current layer entity.
     */
    entityDownstreamCount?: number;
    /**
     * Count of entities upstream current layer entity.
     */
    entityUpstreamCount?: number;
}
