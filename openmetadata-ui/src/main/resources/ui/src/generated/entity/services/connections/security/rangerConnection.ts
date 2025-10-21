/**
 * Apache Ranger Connection Config
 */
export interface RangerConnection {
    /**
     * Authentication type to connect to Apache Ranger.
     */
    authType: AuthenticationType;
    /**
     * Apache Ranger Admin URL.
     */
    hostPort: string;
    /**
     * Service Type
     */
    type?: RangerType;
}

/**
 * Authentication type to connect to Apache Ranger.
 *
 * Configuration for connecting to Ranger Basic Auth.
 */
export interface AuthenticationType {
    /**
     * Ranger password to authenticate to the API.
     */
    password: string;
    /**
     * Ranger user to authenticate to the API.
     */
    username: string;
}

/**
 * Service Type
 *
 * Apache Ranger service type
 */
export enum RangerType {
    Ranger = "Ranger",
}
