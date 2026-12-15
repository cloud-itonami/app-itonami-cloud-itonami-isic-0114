import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logYieldRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brixPercent: {
      displayName: 'BrixPercent';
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tonnage: {
      displayName: 'Tonnage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tonsPerHectare: {
      displayName: 'TonsPerHectare';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Record harvest yield data including tonnage, brix, and quality grade.
   */
  export interface Params {
    readonly brixPercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly tonnage: ActionParam.PrimitiveType<'double'>;

    readonly tonsPerHectare?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record harvest yield data including tonnage, brix, and quality grade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logYieldRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logYieldRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record harvest yield data including tonnage, brix, and quality grade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} brixPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"double">} tonnage
 * @param {ActionParam.PrimitiveType<"double">} [tonsPerHectare]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logYieldRecord extends ActionDefinition<logYieldRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logYieldRecord';
    description: 'Record harvest yield data including tonnage, brix, and quality grade.';
    displayName: 'Log Yield Record';
    modifiedEntities: {
      YieldRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logYieldRecord.ParamsDefinition;
    rid: 'ri.action.log-yield-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-yield-record';

    signatures: logYieldRecord.Signatures;
  };
  apiName: 'logYieldRecord';
  type: 'action';
  unsanitizedApiName: 'log-yield-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logYieldRecord: logYieldRecord = {
  apiName: 'logYieldRecord',
  type: 'action',
  unsanitizedApiName: 'log-yield-record',
  osdkMetadata: $osdkMetadata,
};
