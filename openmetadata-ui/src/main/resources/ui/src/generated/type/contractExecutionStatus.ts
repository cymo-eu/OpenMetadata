/**
 * Status of the data contract execution.
 */
export enum ContractExecutionStatus {
    Aborted = "Aborted",
    Failed = "Failed",
    PartialSuccess = "PartialSuccess",
    Queued = "Queued",
    Running = "Running",
    Success = "Success",
}
