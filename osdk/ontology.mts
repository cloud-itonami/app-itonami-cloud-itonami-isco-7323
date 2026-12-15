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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7323 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopSchedule = defineObject({
  apiName: "WorkshopSchedule",
  displayName: "Workshop Schedule",
  pluralDisplayName: "Workshop Schedules",
  description: "A scheduled production plan for a print-finishing and binding workshop, encompassing job assignments, time windows, and resource allocation.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    workshopName: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    totalCapacity: int(),
    auditId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual worker assigned to print-finishing and binding operations, with role, certification, and availability records.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    displayName: str(),
    roleCode: str(),
    certificationLevel: int(),
    hireDate: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionJob = defineObject({
  apiName: "ProductionJob",
  displayName: "Production Job",
  pluralDisplayName: "Production Jobs",
  description: "A discrete print-finishing or binding task assigned to a workshop schedule, tracking progress, quality metrics, and deadlines.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    jobTitle: str(),
    deadline: ts(),
    qualityScore: dbl(),
    status: str(),
    estimatedHours: dbl(),
    scheduleId: str(),
    crewId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or material-supply order tied to production jobs, tracking vendor, quantity, delivery status, and cost.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    vendorName: str(),
    quantity: int(),
    unitCost: dbl(),
    deliveryDate: ts(),
    isFulfilled: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-logged decision record produced by the PrintBindWorkerGovernor, capturing approval, escalation, or hold outcomes under the governor-gated actor pattern.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    timestamp: ts(),
    requiresApproval: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditRecord = defineObject({
  apiName: "SafetyAuditRecord",
  displayName: "Safety Audit Record",
  pluralDisplayName: "Safety Audit Records",
  description: "An audit entry documenting safety inspections, compliance checks, or incident reports within the print-finishing workshop.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    auditType: str(),
    findings: str(),
    severity: int(),
    auditDate: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScheduleContainsJob = defineLink({
  apiName: "scheduleContainsJob",
  one: {
    object: objWorkshopSchedule,
    metadata: {
      apiName: "productionJobs",
      displayName: "productionJobs",
      pluralDisplayName: "productionJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionJob,
    metadata: {
      apiName: "parentSchedule",
      displayName: "parentSchedule",
      pluralDisplayName: "parentSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkCrewAssignedToJob = defineLink({
  apiName: "crewAssignedToJob",
  one: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionJob,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkJobRequiresSupply = defineLink({
  apiName: "jobRequiresSupply",
  one: {
    object: objProductionJob,
    metadata: {
      apiName: "requiredSupplyOrders",
      displayName: "requiredSupplyOrders",
      pluralDisplayName: "requiredSupplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supportingJob",
      displayName: "supportingJob",
      pluralDisplayName: "supportingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkGovernorDecidedOnJob = defineLink({
  apiName: "governorDecidedOnJob",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionJob,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAuditCoversSchedule = defineLink({
  apiName: "auditCoversSchedule",
  one: {
    object: objSafetyAuditRecord,
    metadata: {
      apiName: "coveredSchedules",
      displayName: "coveredSchedules",
      pluralDisplayName: "coveredSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopSchedule,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditId",
});

export const actionAssignCrewToJob = defineCreateObjectAction({
  objectType: objProductionJob,
  apiName: "assign-crew-to-job",
  displayName: "Assign Crew to Job",
  description: "Assigns a qualified crew member to a production job, validating certification level and availability before assignment.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    jobTitle: reqStr(),
    deadline: reqTs(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalates a governor decision to human-in-the-loop review when the actor pattern triggers an :escalate? condition.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Marks a supply order as fulfilled and records the actual delivery date and quantity received.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    vendorName: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProductionJob = defineCreateObjectAction({
  objectType: objProductionJob,
  apiName: "complete-production-job",
  displayName: "Complete Production Job",
  description: "Marks a production job as completed, records the quality score, and triggers governor review for commit or hold.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    jobTitle: reqStr(),
    deadline: reqTs(),
    qualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditRecord,
  apiName: "log-safety-audit",
  displayName: "Log Safety Audit",
  description: "Creates a new safety audit record linked to a workshop schedule, capturing findings and severity for compliance tracking.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    auditType: reqStr(),
    findings: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
