import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRatoonCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentGrowthStage: {
      displayName: 'CurrentGrowthStage';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cycleNumber: {
      displayName: 'CycleNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    expectedHarvestDate: {
      displayName: 'ExpectedHarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHarvestReady: {
      displayName: 'IsHarvestReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sproutDate: {
      displayName: 'SproutDate';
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
   * Start a new ratoon cycle on a field, recording sprout date and growth model.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentGrowthStage?: ActionParam.PrimitiveType<'string'> | null;

    readonly cycleNumber: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedHarvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHarvestReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sproutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new ratoon cycle on a field, recording sprout date and growth model.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRatoonCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRatoonCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new ratoon cycle on a field, recording sprout date and growth model.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentGrowthStage]
 * @param {ActionParam.PrimitiveType<"integer">} cycleNumber
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expectedHarvestDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHarvestReady]
 * @param {ActionParam.PrimitiveType<"timestamp">} sproutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRatoonCycle extends ActionDefinition<initiateRatoonCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRatoonCycle';
    description: 'Start a new ratoon cycle on a field, recording sprout date and growth model.';
    displayName: 'Initiate Ratoon Cycle';
    modifiedEntities: {
      RatoonCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRatoonCycle.ParamsDefinition;
    rid: 'ri.action.initiate-ratoon-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-ratoon-cycle';

    signatures: initiateRatoonCycle.Signatures;
  };
  apiName: 'initiateRatoonCycle';
  type: 'action';
  unsanitizedApiName: 'initiate-ratoon-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRatoonCycle: initiateRatoonCycle = {
  apiName: 'initiateRatoonCycle',
  type: 'action',
  unsanitizedApiName: 'initiate-ratoon-cycle',
  osdkMetadata: $osdkMetadata,
};
