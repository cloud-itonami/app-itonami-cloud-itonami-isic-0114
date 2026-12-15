export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-011-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sugarcaneplantationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sugar-Cane Plantation Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing sugar-cane plantation field operations, ratoon cycles, yield tracking, and governor-gated decision workflows under ISIC Rev. 4 0114." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sugar-cane-plantation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaneField": "entityId",
  "RatoonCycle": "entityId",
  "YieldRecord": "entityId",
  "FieldOperation": "entityId",
  "SupplyProcurement": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cane-field": {
    "objectType": "CaneField",
    "primaryKey": "entityId"
  },
  "initiate-ratoon-cycle": {
    "objectType": "RatoonCycle",
    "primaryKey": "entityId"
  },
  "log-yield-record": {
    "objectType": "YieldRecord",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "approve-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
