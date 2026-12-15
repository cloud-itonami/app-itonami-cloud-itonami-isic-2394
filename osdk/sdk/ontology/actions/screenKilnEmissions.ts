import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenKilnEmissions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    co2MgPerM3: {
      displayName: 'Co2MgPerM3';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    measuredTimestamp: {
      displayName: 'MeasuredTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noxMgPerM3: {
      displayName: 'NoxMgPerM3';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    particulateMgPerM3: {
      displayName: 'ParticulateMgPerM3';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    thresholdExceeded: {
      displayName: 'ThresholdExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Screens a kiln-stack emissions measurement against regulatory thresholds and flags exceedances.
   */
  export interface Params {
    readonly co2MgPerM3?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly noxMgPerM3: ActionParam.PrimitiveType<'double'>;

    readonly particulateMgPerM3?: ActionParam.PrimitiveType<'double'> | null;

    readonly thresholdExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Screens a kiln-stack emissions measurement against regulatory thresholds and flags exceedances.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenKilnEmissions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenKilnEmissions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Screens a kiln-stack emissions measurement against regulatory thresholds and flags exceedances.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [co2MgPerM3]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredTimestamp
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"double">} noxMgPerM3
 * @param {ActionParam.PrimitiveType<"double">} [particulateMgPerM3]
 * @param {ActionParam.PrimitiveType<"boolean">} [thresholdExceeded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenKilnEmissions extends ActionDefinition<screenKilnEmissions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenKilnEmissions';
    description: 'Screens a kiln-stack emissions measurement against regulatory thresholds and flags exceedances.';
    displayName: 'Screen Kiln Emissions';
    modifiedEntities: {
      EmissionsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenKilnEmissions.ParamsDefinition;
    rid: 'ri.action.screen-kiln-emissions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-kiln-emissions';

    signatures: screenKilnEmissions.Signatures;
  };
  apiName: 'screenKilnEmissions';
  type: 'action';
  unsanitizedApiName: 'screen-kiln-emissions';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenKilnEmissions: screenKilnEmissions = {
  apiName: 'screenKilnEmissions',
  type: 'action',
  unsanitizedApiName: 'screen-kiln-emissions',
  osdkMetadata: $osdkMetadata,
};
