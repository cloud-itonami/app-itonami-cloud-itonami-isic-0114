import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCaneField = defineObject({
  apiName: "CaneField",
  displayName: "Cane Field",
  pluralDisplayName: "Cane Fields",
  description: "A physical plot of land designated for sugar-cane cultivation, tracked through planting and ratoon cycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastHarvestDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRatoonCycle = defineObject({
  apiName: "RatoonCycle",
  displayName: "Ratoon Cycle",
  pluralDisplayName: "Ratoon Cycles",
  description: "A regrowth cycle following initial planting or a prior harvest, tracked from sprouting to maturity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleNumber: int(),
    sproutDate: ts(),
    expectedHarvestDate: ts(),
    currentGrowthStage: str(),
    isHarvestReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldRecord = defineObject({
  apiName: "YieldRecord",
  displayName: "Yield Record",
  pluralDisplayName: "Yield Records",
  description: "Logged yield data for a completed harvest including tonnage, brix percentage, and quality metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestDate: ts(),
    tonnage: dbl(),
    brixPercent: dbl(),
    tonsPerHectare: dbl(),
    qualityGrade: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or executed field operation such as planting, fertilizing, pre-harvest burn, or harvest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledDate: ts(),
    executedDate: ts(),
    status: str(),
    governorDecision: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "Procurement record for inputs such as fertilizer, seed cane, or equipment parts needed for field operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    orderDate: ts(),
    isReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a decision, commit, hold, or approval event in the operations pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorIdentity: str(),
    decisionRationale: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFieldHasRatoonCycles = defineLink({
  apiName: "fieldHasRatoonCycles",
  one: {
    object: objCaneField,
    metadata: {
      apiName: "ratoonCycles",
      displayName: "ratoonCycles",
      pluralDisplayName: "ratoonCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRatoonCycle,
    metadata: {
      apiName: "parentField",
      displayName: "parentField",
      pluralDisplayName: "parentField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRatoonCycleYields = defineLink({
  apiName: "ratoonCycleYields",
  one: {
    object: objRatoonCycle,
    metadata: {
      apiName: "yieldRecords",
      displayName: "yieldRecords",
      pluralDisplayName: "yieldRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldRecord,
    metadata: {
      apiName: "sourceCycle",
      displayName: "sourceCycle",
      pluralDisplayName: "sourceCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationTargetsField = defineLink({
  apiName: "fieldOperationTargetsField",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "targetedOperations",
      displayName: "targetedOperations",
      pluralDisplayName: "targetedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaneField,
    metadata: {
      apiName: "targetField",
      displayName: "targetField",
      pluralDisplayName: "targetField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationRequiresSupply = defineLink({
  apiName: "fieldOperationRequiresSupply",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "supportingOperation",
      displayName: "supportingOperation",
      pluralDisplayName: "supportingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationLoggedInLedger = defineLink({
  apiName: "fieldOperationLoggedInLedger",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceOperation",
      displayName: "sourceOperation",
      pluralDisplayName: "sourceOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCaneField = defineCreateObjectAction({
  objectType: objCaneField,
  apiName: "register-cane-field",
  displayName: "Register Cane Field",
  description: "Create a new cane field record with area, soil type, and initial status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fieldName: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRatoonCycle = defineCreateObjectAction({
  objectType: objRatoonCycle,
  apiName: "initiate-ratoon-cycle",
  displayName: "Initiate Ratoon Cycle",
  description: "Start a new ratoon cycle on a field, recording sprout date and growth model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cycleNumber: reqInt(),
    sproutDate: reqTs(),
    expectedHarvestDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogYieldRecord = defineCreateObjectAction({
  objectType: objYieldRecord,
  apiName: "log-yield-record",
  displayName: "Log Yield Record",
  description: "Record harvest yield data including tonnage, brix, and quality grade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestDate: reqTs(),
    tonnage: reqDbl(),
    brixPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Create a new field operation entry with type, scheduled date, and target field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    executedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "approve-field-operation",
  displayName: "Approve Field Operation",
  description: "Governor approves a pending field operation, transitioning status to approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    executedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable decision record to the audit ledger for transparency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
