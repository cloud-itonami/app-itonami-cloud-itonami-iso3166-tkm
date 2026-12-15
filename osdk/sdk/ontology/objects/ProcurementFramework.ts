import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceCheck } from './ComplianceCheck.js';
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

export namespace ProcurementFramework {
  export type PropertyKeys =
    | 'checkId'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactmentYear'
    | 'executionMode'
    | 'frameworkId'
    | 'frameworkName'
    | 'governanceStatus'
    | 'isActive'
    | 'lastVerifiedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingCheck: $SingleLinkAccessor<ComplianceCheck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['string'] | undefined;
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
     *   display name: 'EnactmentYear'
     */
    readonly enactmentYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrameworkId'
     */
    readonly frameworkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FrameworkName'
     */
    readonly frameworkName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementFramework, ProcurementFramework.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementFramework.Props = keyof ProcurementFramework.Props,
  > = $Osdk.Instance<ProcurementFramework, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementFramework.Props = keyof ProcurementFramework.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementFramework extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementFramework';
  primaryKeyApiName: 'frameworkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementFramework.ObjectSet;
    props: ProcurementFramework.Props;
    linksType: ProcurementFramework.Links;
    strictProps: ProcurementFramework.StrictProps;
    requiredProps: 'frameworkId';
    apiName: 'ProcurementFramework';
    description: 'A Turkmenistan legal or regulatory framework governing public procurement, such as the 2014 Law on Tenders.';
    displayName: 'Procurement Framework';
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
      governingCheck: $ObjectMetadata.Link<ComplianceCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'frameworkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnactmentYear'
       */
      enactmentYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameworkId'
       */
      frameworkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameworkName'
       */
      frameworkName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementFramework';
    status: 'ACTIVE';
    titleProperty: 'frameworkId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementFramework = {
  type: 'object',
  apiName: 'ProcurementFramework',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'frameworkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementFramework',
  },
} satisfies ProcurementFramework & { internalDoNotUseMetadata: { rid: string } } as ProcurementFramework;
