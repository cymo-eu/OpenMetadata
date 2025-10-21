/**
 * Remove domains from the selected assets.
 */
export interface RemoveDomainAction {
    /**
     * Application Type
     */
    type: RemoveDomainActionType;
}

/**
 * Application Type
 *
 * Remove Domain Action Type
 */
export enum RemoveDomainActionType {
    RemoveDomainAction = "RemoveDomainAction",
}
