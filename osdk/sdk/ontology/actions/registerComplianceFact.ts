import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerComplianceFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkDescription: {
      displayName: 'CheckDescription';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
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
    isIndependentlyCorroborated: {
      displayName: 'IsIndependentlyCorroborated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ownerAuthority: {
      displayName: 'OwnerAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceCitation: {
      displayName: 'SourceCitation';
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
   * Registers a new independently-corroborated compliance fact for the Turkmenistan market-entry surface, assigning a confidence level and source authority.
   */
  export interface Params {
    readonly checkDescription: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIndependentlyCorroborated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ownerAuthority: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceCitation?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new independently-corroborated compliance fact for the Turkmenistan market-entry surface, assigning a confidence level and source authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerComplianceFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerComplianceFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new independently-corroborated compliance fact for the Turkmenistan market-entry surface, assigning a confidence level and source authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkDescription
 * @param {ActionParam.PrimitiveType<"string">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIndependentlyCorroborated]
 * @param {ActionParam.PrimitiveType<"string">} ownerAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceCitation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerComplianceFact extends ActionDefinition<registerComplianceFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerComplianceFact';
    description: 'Registers a new independently-corroborated compliance fact for the Turkmenistan market-entry surface, assigning a confidence level and source authority.';
    displayName: 'Register Compliance Fact';
    modifiedEntities: {
      RegistrationFact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerComplianceFact.ParamsDefinition;
    rid: 'ri.action.register-compliance-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-compliance-fact';

    signatures: registerComplianceFact.Signatures;
  };
  apiName: 'registerComplianceFact';
  type: 'action';
  unsanitizedApiName: 'register-compliance-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerComplianceFact: registerComplianceFact = {
  apiName: 'registerComplianceFact',
  type: 'action',
  unsanitizedApiName: 'register-compliance-fact',
  osdkMetadata: $osdkMetadata,
};
