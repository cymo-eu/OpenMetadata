/**
 * SubType of the Node.
 */
export enum NodeSubType {
    CheckEntityAttributesTask = "checkEntityAttributesTask",
    CreateAndRunIngestionPipelineTask = "createAndRunIngestionPipelineTask",
    DataCompletenessTask = "dataCompletenessTask",
    EndEvent = "endEvent",
    ParallelGateway = "parallelGateway",
    RollbackEntityTask = "rollbackEntityTask",
    RunAppTask = "runAppTask",
    SetEntityAttributeTask = "setEntityAttributeTask",
    SetEntityCertificationTask = "setEntityCertificationTask",
    SetGlossaryTermStatusTask = "setGlossaryTermStatusTask",
    StartEvent = "startEvent",
    UserApprovalTask = "userApprovalTask",
}
