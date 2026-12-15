export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-811-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.minequarryschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8111" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-8111 Mine/Quarry Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for mine and quarry site scheduling, extraction-log tracking, crew shift management, safety flagging, and equipment/consumables order coordination for ISCO-08 occupation 8111 (" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mine-quarry-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExtractionLogRecord": "entityId",
  "CrewShiftAssignment": "entityId",
  "SafetyConcernFlag": "entityId",
  "EquipmentOrderRequest": "entityId",
  "MineQuarrySite": "entityId",
  "GovernorDecisionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-extraction-progress": {
    "objectType": "ExtractionLogRecord",
    "primaryKey": "entityId"
  },
  "assign-crew-to-shift": {
    "objectType": "CrewShiftAssignment",
    "primaryKey": "entityId"
  },
  "raise-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "submit-equipment-order": {
    "objectType": "EquipmentOrderRequest",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
