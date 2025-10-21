/**
 * SSAS Metadata Database Connection Config
 */
export interface SsasConnection {
    /**
     * HTTP Link for SSAS ACCESS
     */
    httpConnection: string;
    /**
     * Password
     */
    password:                    string;
    supportsLineageExtraction?:  boolean;
    supportsMetadataExtraction?: boolean;
    /**
     * Service Type
     */
    type?: SSASType;
    /**
     * Username
     */
    username: string;
}

/**
 * Service Type
 *
 * Service type.
 */
export enum SSASType {
    Ssas = "SSAS",
}
