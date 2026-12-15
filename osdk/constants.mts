export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7323" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-732-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.printfinishingbindingworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7323" as const;
export const ONTOLOGY_DISPLAY_NAME = "Print Finishing & Binding Workshop Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7323 print-finishing and binding workshop scheduling, crew management, and supply-coordination logistics under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/print-finishing-binding-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopSchedule": "scheduleId",
  "CrewMember": "crewId",
  "ProductionJob": "jobId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "SafetyAuditRecord": "auditId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-job": {
    "objectType": "ProductionJob",
    "primaryKey": "jobId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "complete-production-job": {
    "objectType": "ProductionJob",
    "primaryKey": "jobId"
  },
  "log-safety-audit": {
    "objectType": "SafetyAuditRecord",
    "primaryKey": "auditId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
