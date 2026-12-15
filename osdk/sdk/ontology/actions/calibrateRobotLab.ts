import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateRobotLab {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    automationLevel: {
      displayName: 'AutomationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    calibrationTimestamp: {
      displayName: 'CalibrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    labStationId: {
      displayName: 'LabStationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotArmStatus: {
      displayName: 'RobotArmStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testsPerformedToday: {
      displayName: 'TestsPerformedToday';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Performs calibration on a robotic quality lab station and records the calibration timestamp.
   */
  export interface Params {
    readonly automationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly calibrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly labStationId: ActionParam.PrimitiveType<'string'>;

    readonly robotArmStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly testsPerformedToday: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs calibration on a robotic quality lab station and records the calibration timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateRobotLab.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateRobotLab.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs calibration on a robotic quality lab station and records the calibration timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [automationLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} labStationId
 * @param {ActionParam.PrimitiveType<"string">} [robotArmStatus]
 * @param {ActionParam.PrimitiveType<"integer">} testsPerformedToday
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateRobotLab extends ActionDefinition<calibrateRobotLab.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateRobotLab';
    description: 'Performs calibration on a robotic quality lab station and records the calibration timestamp.';
    displayName: 'Calibrate Robot Quality Lab';
    modifiedEntities: {
      RobotQualityLab: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateRobotLab.ParamsDefinition;
    rid: 'ri.action.calibrate-robot-lab';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-robot-lab';

    signatures: calibrateRobotLab.Signatures;
  };
  apiName: 'calibrateRobotLab';
  type: 'action';
  unsanitizedApiName: 'calibrate-robot-lab';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateRobotLab: calibrateRobotLab = {
  apiName: 'calibrateRobotLab',
  type: 'action',
  unsanitizedApiName: 'calibrate-robot-lab',
  osdkMetadata: $osdkMetadata,
};
