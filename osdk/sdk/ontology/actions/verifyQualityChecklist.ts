import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyQualityChecklist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistItemsPassed: {
      displayName: 'ChecklistItemsPassed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    checklistItemsTotal: {
      displayName: 'ChecklistItemsTotal';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedTimestamp: {
      displayName: 'LastVerifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    standardVersion: {
      displayName: 'StandardVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Verifies all checklist items for a jurisdiction-specific cement quality standard and updates pass count.
   */
  export interface Params {
    readonly checklistItemsPassed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly checklistItemsTotal: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly standardVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies all checklist items for a jurisdiction-specific cement quality standard and updates pass count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyQualityChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyQualityChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies all checklist items for a jurisdiction-specific cement quality standard and updates pass count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [checklistItemsPassed]
 * @param {ActionParam.PrimitiveType<"integer">} checklistItemsTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} standardVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyQualityChecklist extends ActionDefinition<verifyQualityChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyQualityChecklist';
    description: 'Verifies all checklist items for a jurisdiction-specific cement quality standard and updates pass count.';
    displayName: 'Verify Quality Checklist';
    modifiedEntities: {
      QualityStandardChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyQualityChecklist.ParamsDefinition;
    rid: 'ri.action.verify-quality-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-quality-checklist';

    signatures: verifyQualityChecklist.Signatures;
  };
  apiName: 'verifyQualityChecklist';
  type: 'action';
  unsanitizedApiName: 'verify-quality-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyQualityChecklist: verifyQualityChecklist = {
  apiName: 'verifyQualityChecklist',
  type: 'action',
  unsanitizedApiName: 'verify-quality-checklist',
  osdkMetadata: $osdkMetadata,
};
