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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tkm under ADR-2608130100 and ADR-0093.",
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

export const objRegistrationFact = defineObject({
  apiName: "RegistrationFact",
  displayName: "Registration Fact",
  pluralDisplayName: "Registration Facts",
  description: "An independently-corroborated fact about Turkmenistan's market-entry compliance surface, each carrying an explicit confidence rating and source authority.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    checkDescription: str(),
    ownerAuthority: str(),
    confidenceLevel: str(),
    sourceCitation: str(),
    isIndependentlyCorroborated: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Compliance Check",
  pluralDisplayName: "Compliance Checks",
  description: "A discrete compliance verification step in the Turkmenistan market-entry pipeline, evaluated by the Market-Entry Compliance Governor.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    requiredEvidence: str(),
    passRate: dbl(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    factId: str(),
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
  description: "The output of the Market-Entry Compliance Governor StateGraph, representing a commit, hold, or approval-request outcome for a market-entry application.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    outcome: str(),
    graphPhase: str(),
    confidenceScore: dbl(),
    requiresApproval: bool(),
    decidedAt: ts(),
    ledgerEntryId: str(),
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
  description: "An append-only record in the immutable audit ledger capturing state transitions and decisions in the compliance pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventName: str(),
    eventPayload: str(),
    actorId: str(),
    isImmutable: bool(),
    appendedAt: ts(),
    applicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market Entry Application",
  pluralDisplayName: "Market Entry Applications",
  description: "An application submitted by a foreign or domestic entity seeking to enter the Turkmenistan market under public-sector procurement or business registration rules.",
  primaryKeyPropertyApiName: "applicationId",
  titlePropertyApiName: "applicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    applicationId: str(),
    applicantName: str(),
    registrationJurisdiction: str(),
    submissionDate: ts(),
    currentStatus: str(),
    isApproved: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementFramework = defineObject({
  apiName: "ProcurementFramework",
  displayName: "Procurement Framework",
  pluralDisplayName: "Procurement Frameworks",
  description: "A Turkmenistan legal or regulatory framework governing public procurement, such as the 2014 Law on Tenders.",
  primaryKeyPropertyApiName: "frameworkId",
  titlePropertyApiName: "frameworkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    frameworkId: str(),
    frameworkName: str(),
    enactmentYear: int(),
    confidenceLevel: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupportsComplianceCheck = defineLink({
  apiName: "supportsComplianceCheck",
  one: {
    object: objRegistrationFact,
    metadata: {
      apiName: "supportedChecks",
      displayName: "supportedChecks",
      pluralDisplayName: "supportedChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkEvaluatesApplication = defineLink({
  apiName: "evaluatesApplication",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "evaluatedApplications",
      displayName: "evaluatedApplications",
      pluralDisplayName: "evaluatedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "evaluatingDecision",
      displayName: "evaluatingDecision",
      pluralDisplayName: "evaluatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkRecordsDecision = defineLink({
  apiName: "recordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "recordingEntry",
      displayName: "recordingEntry",
      pluralDisplayName: "recordingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkGovernsProcurement = defineLink({
  apiName: "governsProcurement",
  one: {
    object: objComplianceCheck,
    metadata: {
      apiName: "governedFrameworks",
      displayName: "governedFrameworks",
      pluralDisplayName: "governedFrameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementFramework,
    metadata: {
      apiName: "governingCheck",
      displayName: "governingCheck",
      pluralDisplayName: "governingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkTriggersLedgerEntry = defineLink({
  apiName: "triggersLedgerEntry",
  one: {
    object: objMarketEntryApplication,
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
      apiName: "triggeringApplication",
      displayName: "triggeringApplication",
      pluralDisplayName: "triggeringApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const actionRegisterComplianceFact = defineCreateObjectAction({
  objectType: objRegistrationFact,
  apiName: "register-compliance-fact",
  displayName: "Register Compliance Fact",
  description: "Registers a new independently-corroborated compliance fact for the Turkmenistan market-entry surface, assigning a confidence level and source authority.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    checkDescription: reqStr(),
    ownerAuthority: reqStr(),
    confidenceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateMarketEntry = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "evaluate-market-entry",
  displayName: "Evaluate Market Entry",
  description: "Triggers the Market-Entry Compliance Governor StateGraph to evaluate a market entry application through the intake-advise-govern-decide pipeline.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    outcome: reqStr(),
    graphPhase: reqStr(),
    confidenceScore: reqDbl(),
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
  description: "Appends a new immutable entry to the append-only audit ledger, recording a state transition or decision event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventName: reqStr(),
    eventPayload: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMarketApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-application",
  displayName: "Submit Market Application",
  description: "Submits a new market entry application into the compliance pipeline for evaluation against Turkmenistan registration and procurement requirements.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantName: reqStr(),
    registrationJurisdiction: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProcurementFramework = defineCreateObjectAction({
  objectType: objProcurementFramework,
  apiName: "verify-procurement-framework",
  displayName: "Verify Procurement Framework",
  description: "Re-verifies the accuracy and current status of a Turkmenistan procurement legal framework, updating its confidence level and verification timestamp.",
  status: "active",
  parameterConfiguration: {
    frameworkId: reqStr(),
    frameworkName: reqStr(),
    enactmentYear: reqInt(),
    confidenceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
