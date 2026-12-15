import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchBatchShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    finishedProductMassKg: {
      displayName: 'FinishedProductMassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    qualityVerified: {
      displayName: 'QualityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rawMaterialMassKg: {
      displayName: 'RawMaterialMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shipmentStatus: {
      displayName: 'ShipmentStatus';
      multiplicity: false;
      nullable: true;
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
   * Updates the shipment status of a quality-verified batch to dispatched for dual actuation.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finishedProductMassKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly qualityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rawMaterialMassKg: ActionParam.PrimitiveType<'double'>;

    readonly shipmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the shipment status of a quality-verified batch to dispatched for dual actuation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchBatchShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchBatchShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the shipment status of a quality-verified batch to dispatched for dual actuation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [finishedProductMassKg]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [qualityVerified]
 * @param {ActionParam.PrimitiveType<"double">} rawMaterialMassKg
 * @param {ActionParam.PrimitiveType<"string">} [shipmentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchBatchShipment extends ActionDefinition<dispatchBatchShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchBatchShipment';
    description: 'Updates the shipment status of a quality-verified batch to dispatched for dual actuation.';
    displayName: 'Dispatch Batch Shipment';
    modifiedEntities: {
      CementBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchBatchShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-batch-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-batch-shipment';

    signatures: dispatchBatchShipment.Signatures;
  };
  apiName: 'dispatchBatchShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-batch-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchBatchShipment: dispatchBatchShipment = {
  apiName: 'dispatchBatchShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-batch-shipment',
  osdkMetadata: $osdkMetadata,
};
