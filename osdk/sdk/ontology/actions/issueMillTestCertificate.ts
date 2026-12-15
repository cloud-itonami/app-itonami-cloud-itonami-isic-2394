import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueMillTestCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compressiveStrengthMpa: {
      displayName: 'CompressiveStrengthMpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dualActuationConfirmed: {
      displayName: 'DualActuationConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finenessBlaineValue: {
      displayName: 'FinenessBlaineValue';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issues a Mill Test Certificate for a verified batch, recording compressive strength and fineness results.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly compressiveStrengthMpa: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dualActuationConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finenessBlaineValue?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a Mill Test Certificate for a verified batch, recording compressive strength and fineness results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueMillTestCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueMillTestCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a Mill Test Certificate for a verified batch, recording compressive strength and fineness results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"double">} compressiveStrengthMpa
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dualActuationConfirmed]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [finenessBlaineValue]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueMillTestCertificate extends ActionDefinition<issueMillTestCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueMillTestCertificate';
    description: 'Issues a Mill Test Certificate for a verified batch, recording compressive strength and fineness results.';
    displayName: 'Issue Mill Test Certificate';
    modifiedEntities: {
      MillTestCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueMillTestCertificate.ParamsDefinition;
    rid: 'ri.action.issue-mill-test-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-mill-test-certificate';

    signatures: issueMillTestCertificate.Signatures;
  };
  apiName: 'issueMillTestCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-mill-test-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueMillTestCertificate: issueMillTestCertificate = {
  apiName: 'issueMillTestCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-mill-test-certificate',
  osdkMetadata: $osdkMetadata,
};
