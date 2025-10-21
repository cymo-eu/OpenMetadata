/**
 * Hex Connection Config
 */
export interface HexConnection {
    /**
     * Regex to exclude or include dashboards that matches the pattern.
     */
    dashboardFilterPattern?: FilterPattern;
    /**
     * Hex API URL. For Hex.tech cloud, use https://app.hex.tech
     */
    hostPort: string;
    /**
     * Whether to import Hex project categories as OpenMetadata tags
     */
    includeTags?:                boolean;
    supportsMetadataExtraction?: boolean;
    /**
     * Hex API token for authentication. Can be personal or workspace token.
     */
    token: string;
    /**
     * Type of token to use for authentication
     */
    tokenType?: TokenType;
    /**
     * Service Type
     */
    type?: HexType;
}

/**
 * Regex to exclude or include dashboards that matches the pattern.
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
 * Type of token to use for authentication
 */
export enum TokenType {
    Personal = "personal",
    Workspace = "workspace",
}

/**
 * Service Type
 *
 * Service type.
 */
export enum HexType {
    Hex = "Hex",
}
