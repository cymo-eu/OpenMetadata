/**
 * Pagination information for lineage entities across different layers and depths
 */
export interface LineagePaginationInfo {
    /**
     * Depth-wise breakdown of downstream entities
     */
    downstreamDepthInfo: DepthInfo[];
    /**
     * Maximum depth reached in downstream direction
     */
    maxDownstreamDepth: number;
    /**
     * Maximum depth reached in upstream direction
     */
    maxUpstreamDepth: number;
    /**
     * Total number of downstream entities across all depths
     */
    totalDownstreamEntities: number;
    /**
     * Total number of upstream entities across all depths
     */
    totalUpstreamEntities: number;
    /**
     * Depth-wise breakdown of upstream entities
     */
    upstreamDepthInfo: DepthInfo[];
}

/**
 * Information about entities at a specific depth level
 */
export interface DepthInfo {
    /**
     * The depth level from root entity (0 for root, 1 for immediate upstream/downstream, etc.)
     */
    depth: number;
    /**
     * Total number of entities at this depth level
     */
    entityCount: number;
}
