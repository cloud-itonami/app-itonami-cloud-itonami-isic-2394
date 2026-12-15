export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2394" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-239-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cementmilladvisor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2394" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cement Mill Advisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2394 cement manufacturing covering kiln operations, quality control, emissions screening, and Mill Test Certificate issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cement-mill-advisor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CementBatch": "entityId",
  "KilnOperation": "entityId",
  "QualityStandardChecklist": "entityId",
  "MillTestCertificate": "entityId",
  "RobotQualityLab": "entityId",
  "EmissionsRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cement-batch": {
    "objectType": "CementBatch",
    "primaryKey": "entityId"
  },
  "screen-kiln-emissions": {
    "objectType": "EmissionsRecord",
    "primaryKey": "entityId"
  },
  "verify-quality-checklist": {
    "objectType": "QualityStandardChecklist",
    "primaryKey": "entityId"
  },
  "issue-mill-test-certificate": {
    "objectType": "MillTestCertificate",
    "primaryKey": "entityId"
  },
  "calibrate-robot-lab": {
    "objectType": "RobotQualityLab",
    "primaryKey": "entityId"
  },
  "dispatch-batch-shipment": {
    "objectType": "CementBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
