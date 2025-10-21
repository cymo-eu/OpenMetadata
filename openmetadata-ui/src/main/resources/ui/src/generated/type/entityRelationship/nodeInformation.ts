/**
 * Entity Relationship Node Information.
 */
export interface NodeInformation {
    /**
     * Entity information.
     */
    entity?: any;
    /**
     * Paging information for the node.
     */
    paging?: LayerPaging;
}

/**
 * Paging information for the node.
 *
 * Layer Paging Information for Entity Relationships and Lineage.
 */
export interface LayerPaging {
    /**
     * Total Downstream Entity Count
     */
    entityDownstreamCount?: number;
    /**
     * Total Upstream Entity Count
     */
    entityUpstreamCount?: number;
}
