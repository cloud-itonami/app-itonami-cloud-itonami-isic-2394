import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KilnOperation } from './KilnOperation.js';
import type { QualityStandardChecklist } from './QualityStandardChecklist.js';
import type { MillTestCertificate } from './MillTestCertificate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CementBatch {
  export type PropertyKeys =
    | 'batchCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'finishedProductMassKg'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'qualityVerified'
    | 'rawMaterialMassKg'
    | 'shipmentStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificates: MillTestCertificate.ObjectSet;
    readonly checklists: QualityStandardChecklist.ObjectSet;
    readonly kilnOperations: KilnOperation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinishedProductMassKg'
     */
    readonly finishedProductMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityVerified'
     */
    readonly qualityVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RawMaterialMassKg'
     */
    readonly rawMaterialMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentStatus'
     */
    readonly shipmentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CementBatch, CementBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CementBatch.Props = keyof CementBatch.Props,
  > = $Osdk.Instance<CementBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CementBatch.Props = keyof CementBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CementBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CementBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CementBatch.ObjectSet;
    props: CementBatch.Props;
    linksType: CementBatch.Links;
    strictProps: CementBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CementBatch';
    description: 'A production batch of cement from the finish mill, tracked from raw intake through quality verification to shipment.';
    displayName: 'Cement Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      certificates: $ObjectMetadata.Link<MillTestCertificate, true>;
      checklists: $ObjectMetadata.Link<QualityStandardChecklist, true>;
      kilnOperations: $ObjectMetadata.Link<KilnOperation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinishedProductMassKg'
       */
      finishedProductMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityVerified'
       */
      qualityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RawMaterialMassKg'
       */
      rawMaterialMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentStatus'
       */
      shipmentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CementBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CementBatch = {
  type: 'object',
  apiName: 'CementBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CementBatch',
  },
} satisfies CementBatch & { internalDoNotUseMetadata: { rid: string } } as CementBatch;
