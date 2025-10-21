/**
 * SecurityService Metadata Pipeline Configuration.
 */
export interface SecurityServiceMetadataPipeline {
    /**
     * Pipeline type
     */
    type?: SecurityMetadataConfigType;
}

/**
 * Pipeline type
 *
 * Security Source Config Metadata Pipeline type
 */
export enum SecurityMetadataConfigType {
    SecurityMetadata = "SecurityMetadata",
}
