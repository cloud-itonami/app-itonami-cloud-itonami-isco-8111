import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logExtractionProgress {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depthMeters: {
      displayName: 'DepthMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftId: {
      displayName: 'ShiftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteCode: {
      displayName: 'SiteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tonnageExtracted: {
      displayName: 'TonnageExtracted';
      multiplicity: false;
      nullable: false;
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
   * Record a new extraction log entry for a mine or quarry site, capturing tonnage, depth, and shift attribution.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftId: ActionParam.PrimitiveType<'string'>;

    readonly siteCode: ActionParam.PrimitiveType<'string'>;

    readonly tonnageExtracted: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new extraction log entry for a mine or quarry site, capturing tonnage, depth, and shift attribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logExtractionProgress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logExtractionProgress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new extraction log entry for a mine or quarry site, capturing tonnage, depth, and shift attribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [depthMeters]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} shiftId
 * @param {ActionParam.PrimitiveType<"string">} siteCode
 * @param {ActionParam.PrimitiveType<"double">} tonnageExtracted
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logExtractionProgress extends ActionDefinition<logExtractionProgress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logExtractionProgress';
    description: 'Record a new extraction log entry for a mine or quarry site, capturing tonnage, depth, and shift attribution.';
    displayName: 'Log Extraction Progress';
    modifiedEntities: {
      ExtractionLogRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logExtractionProgress.ParamsDefinition;
    rid: 'ri.action.log-extraction-progress';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-extraction-progress';

    signatures: logExtractionProgress.Signatures;
  };
  apiName: 'logExtractionProgress';
  type: 'action';
  unsanitizedApiName: 'log-extraction-progress';
  osdkMetadata: typeof $osdkMetadata;
}

export const logExtractionProgress: logExtractionProgress = {
  apiName: 'logExtractionProgress',
  type: 'action',
  unsanitizedApiName: 'log-extraction-progress',
  osdkMetadata: $osdkMetadata,
};
