/**
 * Rolls back an entity to its previous approved version. Always rolls back to the most
 * recent 'Approved' status.
 */
export interface RollbackEntityTask {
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
    name:                string;
    output?:             string[];
    outputNamespaceMap?: { [key: string]: string };
    subType?:            string;
    type?:               string;
}

export interface NodeConfiguration {
}

export interface InputNamespaceMap {
    relatedEntity: string;
    updatedBy?:    string;
}
