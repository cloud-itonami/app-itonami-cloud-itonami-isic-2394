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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2394 under ADR-2608130100 and ADR-0093.",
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

export const objCementBatch = defineObject({
  apiName: "CementBatch",
  displayName: "Cement Batch",
  pluralDisplayName: "Cement Batchs",
  description: "A production batch of cement from the finish mill, tracked from raw intake through quality verification to shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    intakeTimestamp: ts(),
    rawMaterialMassKg: dbl(),
    finishedProductMassKg: dbl(),
    qualityVerified: bool(),
    shipmentStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKilnOperation = defineObject({
  apiName: "KilnOperation",
  displayName: "Kiln Operation",
  pluralDisplayName: "Kiln Operations",
  description: "A clinker-kiln firing cycle including temperature profile, fuel input, and stack emissions data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kilnId: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    peakTemperatureCelsius: dbl(),
    fuelConsumptionM3: dbl(),
    stackEmissionsScreened: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityStandardChecklist = defineObject({
  apiName: "QualityStandardChecklist",
  displayName: "Quality Standard Checklist",
  pluralDisplayName: "Quality Standard Checklists",
  description: "A jurisdiction-specific cement quality standard evidence checklist used to verify batch compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    standardVersion: str(),
    checklistItemsTotal: int(),
    checklistItemsPassed: int(),
    lastVerifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMillTestCertificate = defineObject({
  apiName: "MillTestCertificate",
  displayName: "Mill Test Certificate",
  pluralDisplayName: "Mill Test Certificates",
  description: "An issued certificate documenting cement quality test results for a specific batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedTimestamp: ts(),
    compressiveStrengthMpa: dbl(),
    finenessBlaineValue: int(),
    dualActuationConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotQualityLab = defineObject({
  apiName: "RobotQualityLab",
  displayName: "Robot Quality Lab",
  pluralDisplayName: "Robot Quality Labs",
  description: "An automated robotic quality laboratory station performing physical tests on cement samples.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    labStationId: str(),
    calibrationTimestamp: ts(),
    testsPerformedToday: int(),
    robotArmStatus: str(),
    automationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsRecord = defineObject({
  apiName: "EmissionsRecord",
  displayName: "Emissions Record",
  pluralDisplayName: "Emissions Records",
  description: "A record of kiln-stack emissions measurements screened against regulatory thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementId: str(),
    measuredTimestamp: ts(),
    noxMgPerM3: dbl(),
    co2MgPerM3: dbl(),
    particulateMgPerM3: dbl(),
    thresholdExceeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedByKiln = defineLink({
  apiName: "batchProducedByKiln",
  one: {
    object: objCementBatch,
    metadata: {
      apiName: "kilnOperations",
      displayName: "kilnOperations",
      pluralDisplayName: "kilnOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKilnOperation,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchVerifiedByChecklist = defineLink({
  apiName: "batchVerifiedByChecklist",
  one: {
    object: objCementBatch,
    metadata: {
      apiName: "checklists",
      displayName: "checklists",
      pluralDisplayName: "checklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityStandardChecklist,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchCertifiedByCertificate = defineLink({
  apiName: "batchCertifiedByCertificate",
  one: {
    object: objCementBatch,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMillTestCertificate,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificateTestedByRobotLab = defineLink({
  apiName: "certificateTestedByRobotLab",
  one: {
    object: objMillTestCertificate,
    metadata: {
      apiName: "robotLabs",
      displayName: "robotLabs",
      pluralDisplayName: "robotLabs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotQualityLab,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKilnEmitsRecord = defineLink({
  apiName: "kilnEmitsRecord",
  one: {
    object: objKilnOperation,
    metadata: {
      apiName: "emissionsRecords",
      displayName: "emissionsRecords",
      pluralDisplayName: "emissionsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsRecord,
    metadata: {
      apiName: "kilnOperations",
      displayName: "kilnOperations",
      pluralDisplayName: "kilnOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCementBatch = defineCreateObjectAction({
  objectType: objCementBatch,
  apiName: "register-cement-batch",
  displayName: "Register Cement Batch",
  description: "Registers a new cement batch at intake with raw material mass and assigns a batch code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    intakeTimestamp: reqTs(),
    rawMaterialMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenKilnEmissions = defineCreateObjectAction({
  objectType: objEmissionsRecord,
  apiName: "screen-kiln-emissions",
  displayName: "Screen Kiln Emissions",
  description: "Screens a kiln-stack emissions measurement against regulatory thresholds and flags exceedances.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementId: reqStr(),
    measuredTimestamp: reqTs(),
    noxMgPerM3: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyQualityChecklist = defineCreateObjectAction({
  objectType: objQualityStandardChecklist,
  apiName: "verify-quality-checklist",
  displayName: "Verify Quality Checklist",
  description: "Verifies all checklist items for a jurisdiction-specific cement quality standard and updates pass count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    standardVersion: reqStr(),
    checklistItemsTotal: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMillTestCertificate = defineCreateObjectAction({
  objectType: objMillTestCertificate,
  apiName: "issue-mill-test-certificate",
  displayName: "Issue Mill Test Certificate",
  description: "Issues a Mill Test Certificate for a verified batch, recording compressive strength and fineness results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedTimestamp: reqTs(),
    compressiveStrengthMpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateRobotLab = defineCreateObjectAction({
  objectType: objRobotQualityLab,
  apiName: "calibrate-robot-lab",
  displayName: "Calibrate Robot Quality Lab",
  description: "Performs calibration on a robotic quality lab station and records the calibration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    labStationId: reqStr(),
    calibrationTimestamp: reqTs(),
    testsPerformedToday: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchBatchShipment = defineCreateObjectAction({
  objectType: objCementBatch,
  apiName: "dispatch-batch-shipment",
  displayName: "Dispatch Batch Shipment",
  description: "Updates the shipment status of a quality-verified batch to dispatched for dual actuation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    intakeTimestamp: reqTs(),
    rawMaterialMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
