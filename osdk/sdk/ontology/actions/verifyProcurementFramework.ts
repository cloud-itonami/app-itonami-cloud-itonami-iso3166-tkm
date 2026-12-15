import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProcurementFramework {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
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
    enactmentYear: {
      displayName: 'EnactmentYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkId: {
      displayName: 'FrameworkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameworkName: {
      displayName: 'FrameworkName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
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
   * Re-verifies the accuracy and current status of a Turkmenistan procurement legal framework, updating its confidence level and verification timestamp.
   */
  export interface Params {
    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentYear: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameworkId: ActionParam.PrimitiveType<'string'>;

    readonly frameworkName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies the accuracy and current status of a Turkmenistan procurement legal framework, updating its confidence level and verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProcurementFramework.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProcurementFramework.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies the accuracy and current status of a Turkmenistan procurement legal framework, updating its confidence level and verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"string">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} enactmentYear
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frameworkId
 * @param {ActionParam.PrimitiveType<"string">} frameworkName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyProcurementFramework extends ActionDefinition<verifyProcurementFramework.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProcurementFramework';
    description: 'Re-verifies the accuracy and current status of a Turkmenistan procurement legal framework, updating its confidence level and verification timestamp.';
    displayName: 'Verify Procurement Framework';
    modifiedEntities: {
      ProcurementFramework: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProcurementFramework.ParamsDefinition;
    rid: 'ri.action.verify-procurement-framework';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-procurement-framework';

    signatures: verifyProcurementFramework.Signatures;
  };
  apiName: 'verifyProcurementFramework';
  type: 'action';
  unsanitizedApiName: 'verify-procurement-framework';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProcurementFramework: verifyProcurementFramework = {
  apiName: 'verifyProcurementFramework',
  type: 'action',
  unsanitizedApiName: 'verify-procurement-framework',
  osdkMetadata: $osdkMetadata,
};
