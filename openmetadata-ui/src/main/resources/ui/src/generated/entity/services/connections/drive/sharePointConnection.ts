/**
 * SharePoint Connection Config
 */
export interface SharePointConnection {
    /**
     * Application (client) ID from Azure Active Directory
     */
    clientId: string;
    /**
     * Application (client) secret from Azure Active Directory
     */
    clientSecret:         string;
    connectionArguments?: { [key: string]: any };
    connectionOptions?:   { [key: string]: string };
    /**
     * Regex to only include/exclude directories that matches the pattern.
     */
    directoryFilterPattern?: FilterPattern;
    /**
     * SharePoint drive ID. If not provided, default document library will be used
     */
    driveId?: string;
    /**
     * Regex to only include/exclude files that matches the pattern.
     */
    fileFilterPattern?: FilterPattern;
    /**
     * SharePoint site name
     */
    siteName?: string;
    /**
     * SharePoint site URL
     */
    siteUrl: string;
    /**
     * Regex to only include/exclude spreadsheets that matches the pattern.
     */
    spreadsheetFilterPattern?:   FilterPattern;
    supportsMetadataExtraction?: boolean;
    /**
     * Directory (tenant) ID from Azure Active Directory
     */
    tenantId: string;
    /**
     * Service Type
     */
    type?: SharePointType;
    /**
     * Regex to only include/exclude worksheets that matches the pattern.
     */
    worksheetFilterPattern?: FilterPattern;
}

/**
 * Regex to only include/exclude directories that matches the pattern.
 *
 * Regex to only fetch entities that matches the pattern.
 *
 * Regex to only include/exclude files that matches the pattern.
 *
 * Regex to only include/exclude spreadsheets that matches the pattern.
 *
 * Regex to only include/exclude worksheets that matches the pattern.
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
 * Service Type
 *
 * SharePoint service type
 */
export enum SharePointType {
    SharePoint = "SharePoint",
}
