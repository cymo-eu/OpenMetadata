/**
 * Sets any Entity attribute field to the configured value.
 */
export interface SetEntityAttributeTask {
    config?: NodeConfiguration;
    /**
     * Description of the Node.
     */
    description?: string;
    /**
     * Display Name that identifies this Node.
     */
    displayName?:       string;
    input?:             string[];
    inputNamespaceMap?: InputNamespaceMap;
    /**
     * Name that identifies this Node.
     */
    name?:    string;
    output?:  string[];
    subType?: string;
    type?:    string;
    [property: string]: any;
}

export interface NodeConfiguration {
    /**
     * Entity field name to set (e.g., 'status', 'description', 'displayName')
     */
    fieldName: string;
    /**
     * Value to set for the field
     */
    fieldValue: string;
}

export interface InputNamespaceMap {
    relatedEntity: string;
    updatedBy?:    string;
}
