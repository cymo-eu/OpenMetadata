/**
 * Test Spark Engine Connection to test user provided configuration is valid or not.
 */
export interface TestSparkEngineConnection {
    /**
     * Optional value of the ingestion runner name responsible for running the test
     */
    ingestionRunner?: string;
    /**
     * Spark Engine Configuration.
     */
    sparkEngine?: SparkEngineConfiguration;
}

/**
 * Spark Engine Configuration.
 *
 * This schema defines the configuration for a Spark Engine runner.
 */
export interface SparkEngineConfiguration {
    config?: Config;
    /**
     * Spark Connect Remote URL.
     */
    remote: string;
    type:   Type;
}

export interface Config {
    /**
     * Additional Spark configuration properties as key-value pairs.
     */
    extraConfig?: { [key: string]: any };
    /**
     * Temporary path to store the data.
     */
    tempPath?: string;
    [property: string]: any;
}

export enum Type {
    Spark = "Spark",
}
