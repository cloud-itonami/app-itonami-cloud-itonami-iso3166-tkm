export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tkm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tkmmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tkm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Turkmenistan Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Turkmenistan (TKM) public-sector market-entry and procurement compliance governance, covering registration facts, compliance checks, governor decisions, and audit ledger entries." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tkm-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistrationFact": "factId",
  "ComplianceCheck": "checkId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MarketEntryApplication": "applicationId",
  "ProcurementFramework": "frameworkId"
} as const;
export const ACTION_BINDINGS = {
  "register-compliance-fact": {
    "objectType": "RegistrationFact",
    "primaryKey": "factId"
  },
  "evaluate-market-entry": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "submit-market-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "applicationId"
  },
  "verify-procurement-framework": {
    "objectType": "ProcurementFramework",
    "primaryKey": "frameworkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
