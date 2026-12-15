import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8111 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExtractionLogRecord = defineObject({
  apiName: "ExtractionLogRecord",
  displayName: "Extraction Log Record",
  pluralDisplayName: "Extraction Log Records",
  description: "A single record of mining or quarrying extraction progress at a site, including tonnage, depth, and shift attribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    shiftId: str(),
    tonnageExtracted: dbl(),
    depthMeters: dbl(),
    loggedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShiftAssignment = defineObject({
  apiName: "CrewShiftAssignment",
  displayName: "Crew Shift Assignment",
  pluralDisplayName: "Crew Shift Assignments",
  description: "A scheduled assignment of a mining or quarrying crew to a specific shift at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    siteCode: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    headcount: int(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern at a mine or quarry site, such as cave-in risk, gas exposure, or equipment hazard.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    hazardCategory: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentOrderRequest = defineObject({
  apiName: "EquipmentOrderRequest",
  displayName: "Equipment Order Request",
  pluralDisplayName: "Equipment Order Requests",
  description: "An order request for mining or quarrying equipment or consumables needed at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    requestedAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMineQuarrySite = defineObject({
  apiName: "MineQuarrySite",
  displayName: "Mine or Quarry Site",
  pluralDisplayName: "Mine or Quarry Sites",
  description: "A physical mine or quarry site under coordination management, serving as the anchor for all operational records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    siteName: str(),
    siteType: str(),
    activeCrewCount: int(),
    lastInspectionAt: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable audit record of a governor-gated decision made by the mine coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    targetEntityId: str(),
    rationale: str(),
    decidedAt: ts(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasExtractionLogs = defineLink({
  apiName: "siteHasExtractionLogs",
  one: {
    object: objMineQuarrySite,
    metadata: {
      apiName: "extractionLogs",
      displayName: "extractionLogs",
      pluralDisplayName: "extractionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionLogRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasCrewShifts = defineLink({
  apiName: "siteHasCrewShifts",
  one: {
    object: objMineQuarrySite,
    metadata: {
      apiName: "crewShifts",
      displayName: "crewShifts",
      pluralDisplayName: "crewShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasSafetyFlags = defineLink({
  apiName: "siteHasSafetyFlags",
  one: {
    object: objMineQuarrySite,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasEquipmentOrders = defineLink({
  apiName: "siteHasEquipmentOrders",
  one: {
    object: objMineQuarrySite,
    metadata: {
      apiName: "equipmentOrders",
      displayName: "equipmentOrders",
      pluralDisplayName: "equipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentOrderRequest,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionTargets = defineLink({
  apiName: "governorDecisionTargets",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMineQuarrySite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogExtractionProgress = defineCreateObjectAction({
  objectType: objExtractionLogRecord,
  apiName: "log-extraction-progress",
  displayName: "Log Extraction Progress",
  description: "Record a new extraction log entry for a mine or quarry site, capturing tonnage, depth, and shift attribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    shiftId: reqStr(),
    tonnageExtracted: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToShift = defineCreateObjectAction({
  objectType: objCrewShiftAssignment,
  apiName: "assign-crew-to-shift",
  displayName: "Assign Crew to Shift",
  description: "Create or update a crew shift assignment for a specific site and time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    siteCode: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "raise-safety-concern",
  displayName: "Raise Safety Concern",
  description: "Flag a new safety concern at a site with hazard category and severity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    hazardCategory: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEquipmentOrder = defineCreateObjectAction({
  objectType: objEquipmentOrderRequest,
  apiName: "submit-equipment-order",
  displayName: "Submit Equipment Order",
  description: "Submit a new equipment or consumables order request for a site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Log an immutable governor-gated decision with rationale and finality status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    targetEntityId: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
