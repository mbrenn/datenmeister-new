// Created by DatenMeister.SourcecodeGenerator.TypeScriptInterfaceGenerator Version 1.3.0.0
export namespace _UML
{
        export namespace _Activities
        {
                export class _Activity
                {
                    static edge = "edge";
                    static group = "group";
                    static isReadOnly = "isReadOnly";
                    static isSingleExecution = "isSingleExecution";
                    static node = "node";
                    static partition = "partition";
                    static structuredNode = "structuredNode";
                    static variable = "variable";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Activity_Uri = "dm:///uml.types.internal.datenmeister/#Activity";
                export class _ActivityEdge
                {
                    static activity = "activity";
                    static guard = "guard";
                    static inGroup = "inGroup";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static interrupts = "interrupts";
                    static redefinedEdge = "redefinedEdge";
                    static source = "source";
                    static target = "target";
                    static weight = "weight";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActivityEdge_Uri = "dm:///uml.types.internal.datenmeister/#ActivityEdge";
                export class _ActivityFinalNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActivityFinalNode_Uri = "dm:///uml.types.internal.datenmeister/#ActivityFinalNode";
                export class _ActivityGroup
                {
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActivityGroup_Uri = "dm:///uml.types.internal.datenmeister/#ActivityGroup";
                export class _ActivityNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActivityNode_Uri = "dm:///uml.types.internal.datenmeister/#ActivityNode";
                export class _ActivityParameterNode
                {
                    static parameter = "parameter";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ActivityParameterNode_Uri = "dm:///uml.types.internal.datenmeister/#ActivityParameterNode";
                export class _ActivityPartition
                {
                    static edge = "edge";
                    static isDimension = "isDimension";
                    static isExternal = "isExternal";
                    static node = "node";
                    static represents = "represents";
                    static subpartition = "subpartition";
                    static superPartition = "superPartition";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActivityPartition_Uri = "dm:///uml.types.internal.datenmeister/#ActivityPartition";
                export class _CentralBufferNode
                {
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __CentralBufferNode_Uri = "dm:///uml.types.internal.datenmeister/#CentralBufferNode";
                export class _ControlFlow
                {
                    static activity = "activity";
                    static guard = "guard";
                    static inGroup = "inGroup";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static interrupts = "interrupts";
                    static redefinedEdge = "redefinedEdge";
                    static source = "source";
                    static target = "target";
                    static weight = "weight";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ControlFlow_Uri = "dm:///uml.types.internal.datenmeister/#ControlFlow";
                export class _ControlNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ControlNode_Uri = "dm:///uml.types.internal.datenmeister/#ControlNode";
                export class _DataStoreNode
                {
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __DataStoreNode_Uri = "dm:///uml.types.internal.datenmeister/#DataStoreNode";
                export class _DecisionNode
                {
                    static decisionInput = "decisionInput";
                    static decisionInputFlow = "decisionInputFlow";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DecisionNode_Uri = "dm:///uml.types.internal.datenmeister/#DecisionNode";
                export class _ExceptionHandler
                {
                    static exceptionInput = "exceptionInput";
                    static exceptionType = "exceptionType";
                    static handlerBody = "handlerBody";
                    static protectedNode = "protectedNode";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ExceptionHandler_Uri = "dm:///uml.types.internal.datenmeister/#ExceptionHandler";
                export class _ExecutableNode
                {
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ExecutableNode_Uri = "dm:///uml.types.internal.datenmeister/#ExecutableNode";
                export class _FinalNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __FinalNode_Uri = "dm:///uml.types.internal.datenmeister/#FinalNode";
                export class _FlowFinalNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __FlowFinalNode_Uri = "dm:///uml.types.internal.datenmeister/#FlowFinalNode";
                export class _ForkNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ForkNode_Uri = "dm:///uml.types.internal.datenmeister/#ForkNode";
                export class _InitialNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __InitialNode_Uri = "dm:///uml.types.internal.datenmeister/#InitialNode";
                export class _InterruptibleActivityRegion
                {
                    static interruptingEdge = "interruptingEdge";
                    static node = "node";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __InterruptibleActivityRegion_Uri = "dm:///uml.types.internal.datenmeister/#InterruptibleActivityRegion";
                export class _JoinNode
                {
                    static isCombineDuplicate = "isCombineDuplicate";
                    static joinSpec = "joinSpec";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __JoinNode_Uri = "dm:///uml.types.internal.datenmeister/#JoinNode";
                export class _MergeNode
                {
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __MergeNode_Uri = "dm:///uml.types.internal.datenmeister/#MergeNode";
                export class _ObjectFlow
                {
                    static isMulticast = "isMulticast";
                    static isMultireceive = "isMultireceive";
                    static selection = "selection";
                    static transformation = "transformation";
                    static activity = "activity";
                    static guard = "guard";
                    static inGroup = "inGroup";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static interrupts = "interrupts";
                    static redefinedEdge = "redefinedEdge";
                    static source = "source";
                    static target = "target";
                    static weight = "weight";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ObjectFlow_Uri = "dm:///uml.types.internal.datenmeister/#ObjectFlow";
                export class _ObjectNode
                {
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ObjectNode_Uri = "dm:///uml.types.internal.datenmeister/#ObjectNode";
                export class _Variable
                {
                    static activityScope = "activityScope";
                    static scope = "scope";
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __Variable_Uri = "dm:///uml.types.internal.datenmeister/#Variable";
                export namespace _ObjectNodeOrderingKind
                {
                    export const unordered = "unordered";
                    export const ordered = "ordered";
                    export const LIFO = "LIFO";
                    export const FIFO = "FIFO";
                }

                export enum ___ObjectNodeOrderingKind
                {
                    unordered,
                    ordered,
                    LIFO,
                    FIFO
                }

        }

        export namespace _Values
        {
                export class _Duration
                {
                    static expr = "expr";
                    static observation = "observation";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __Duration_Uri = "dm:///uml.types.internal.datenmeister/#Duration";
                export class _DurationConstraint
                {
                    static firstEvent = "firstEvent";
                    static specification = "specification";
                    static constrainedElement = "constrainedElement";
                    static context = "context";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __DurationConstraint_Uri = "dm:///uml.types.internal.datenmeister/#DurationConstraint";
                export class _DurationInterval
                {
                    static max = "max";
                    static min = "min";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __DurationInterval_Uri = "dm:///uml.types.internal.datenmeister/#DurationInterval";
                export class _DurationObservation
                {
                    static event = "event";
                    static firstEvent = "firstEvent";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __DurationObservation_Uri = "dm:///uml.types.internal.datenmeister/#DurationObservation";
                export class _Expression
                {
                    static operand = "operand";
                    static symbol = "symbol";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __Expression_Uri = "dm:///uml.types.internal.datenmeister/#Expression";
                export class _Interval
                {
                    static max = "max";
                    static min = "min";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __Interval_Uri = "dm:///uml.types.internal.datenmeister/#Interval";
                export class _IntervalConstraint
                {
                    static specification = "specification";
                    static constrainedElement = "constrainedElement";
                    static context = "context";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __IntervalConstraint_Uri = "dm:///uml.types.internal.datenmeister/#IntervalConstraint";
                export class _LiteralBoolean
                {
                    static value = "value";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralBoolean_Uri = "dm:///uml.types.internal.datenmeister/#LiteralBoolean";
                export class _LiteralInteger
                {
                    static value = "value";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralInteger_Uri = "dm:///uml.types.internal.datenmeister/#LiteralInteger";
                export class _LiteralNull
                {
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralNull_Uri = "dm:///uml.types.internal.datenmeister/#LiteralNull";
                export class _LiteralReal
                {
                    static value = "value";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralReal_Uri = "dm:///uml.types.internal.datenmeister/#LiteralReal";
                export class _LiteralSpecification
                {
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralSpecification_Uri = "dm:///uml.types.internal.datenmeister/#LiteralSpecification";
                export class _LiteralString
                {
                    static value = "value";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralString_Uri = "dm:///uml.types.internal.datenmeister/#LiteralString";
                export class _LiteralUnlimitedNatural
                {
                    static value = "value";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __LiteralUnlimitedNatural_Uri = "dm:///uml.types.internal.datenmeister/#LiteralUnlimitedNatural";
                export class _Observation
                {
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Observation_Uri = "dm:///uml.types.internal.datenmeister/#Observation";
                export class _OpaqueExpression
                {
                    static behavior = "behavior";
                    static body = "body";
                    static language = "language";
                    static result = "result";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __OpaqueExpression_Uri = "dm:///uml.types.internal.datenmeister/#OpaqueExpression";
                export class _StringExpression
                {
                    static owningExpression = "owningExpression";
                    static subExpression = "subExpression";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static operand = "operand";
                    static symbol = "symbol";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __StringExpression_Uri = "dm:///uml.types.internal.datenmeister/#StringExpression";
                export class _TimeConstraint
                {
                    static firstEvent = "firstEvent";
                    static specification = "specification";
                    static constrainedElement = "constrainedElement";
                    static context = "context";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __TimeConstraint_Uri = "dm:///uml.types.internal.datenmeister/#TimeConstraint";
                export class _TimeExpression
                {
                    static expr = "expr";
                    static observation = "observation";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __TimeExpression_Uri = "dm:///uml.types.internal.datenmeister/#TimeExpression";
                export class _TimeInterval
                {
                    static max = "max";
                    static min = "min";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __TimeInterval_Uri = "dm:///uml.types.internal.datenmeister/#TimeInterval";
                export class _TimeObservation
                {
                    static event = "event";
                    static firstEvent = "firstEvent";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __TimeObservation_Uri = "dm:///uml.types.internal.datenmeister/#TimeObservation";
                export class _ValueSpecification
                {
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __ValueSpecification_Uri = "dm:///uml.types.internal.datenmeister/#ValueSpecification";
        }

        export namespace _UseCases
        {
                export class _Actor
                {
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Actor_Uri = "dm:///uml.types.internal.datenmeister/#Actor";
                export class _Extend
                {
                    static condition = "condition";
                    static extendedCase = "extendedCase";
                    static extension = "extension";
                    static extensionLocation = "extensionLocation";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                }

                export const __Extend_Uri = "dm:///uml.types.internal.datenmeister/#Extend";
                export class _ExtensionPoint
                {
                    static useCase = "useCase";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ExtensionPoint_Uri = "dm:///uml.types.internal.datenmeister/#ExtensionPoint";
                export class _Include
                {
                    static addition = "addition";
                    static includingCase = "includingCase";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                }

                export const __Include_Uri = "dm:///uml.types.internal.datenmeister/#Include";
                export class _UseCase
                {
                    static extend = "extend";
                    static extensionPoint = "extensionPoint";
                    static include = "include";
                    static subject = "subject";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __UseCase_Uri = "dm:///uml.types.internal.datenmeister/#UseCase";
        }

        export namespace _StructuredClassifiers
        {
                export class _Association
                {
                    static endType = "endType";
                    static isDerived = "isDerived";
                    static memberEnd = "memberEnd";
                    static navigableOwnedEnd = "navigableOwnedEnd";
                    static ownedEnd = "ownedEnd";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Association_Uri = "dm:///uml.types.internal.datenmeister/#Association";
                export class _AssociationClass
                {
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static endType = "endType";
                    static isDerived = "isDerived";
                    static memberEnd = "memberEnd";
                    static navigableOwnedEnd = "navigableOwnedEnd";
                    static ownedEnd = "ownedEnd";
                    static relatedElement = "relatedElement";
                }

                export const __AssociationClass_Uri = "dm:///uml.types.internal.datenmeister/#AssociationClass";
                export class _Class
                {
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Class_Uri = "dm:///uml.types.internal.datenmeister/#Class";
                export class _Collaboration
                {
                    static collaborationRole = "collaborationRole";
                    static ownedAttribute = "ownedAttribute";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                }

                export const __Collaboration_Uri = "dm:///uml.types.internal.datenmeister/#Collaboration";
                export class _CollaborationUse
                {
                    static roleBinding = "roleBinding";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CollaborationUse_Uri = "dm:///uml.types.internal.datenmeister/#CollaborationUse";
                export class _Component
                {
                    static isIndirectlyInstantiated = "isIndirectlyInstantiated";
                    static packagedElement = "packagedElement";
                    static provided = "provided";
                    static realization = "realization";
                    static required = "required";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Component_Uri = "dm:///uml.types.internal.datenmeister/#Component";
                export class _ComponentRealization
                {
                    static abstraction = "abstraction";
                    static realizingClassifier = "realizingClassifier";
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __ComponentRealization_Uri = "dm:///uml.types.internal.datenmeister/#ComponentRealization";
                export class _ConnectableElement
                {
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                }

                export const __ConnectableElement_Uri = "dm:///uml.types.internal.datenmeister/#ConnectableElement";
                export class _ConnectableElementTemplateParameter
                {
                    static parameteredElement = "parameteredElement";
                    static _default_ = "default";
                    static ownedDefault = "ownedDefault";
                    static ownedParameteredElement = "ownedParameteredElement";
                    static signature = "signature";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ConnectableElementTemplateParameter_Uri = "dm:///uml.types.internal.datenmeister/#ConnectableElementTemplateParameter";
                export class _Connector
                {
                    static contract = "contract";
                    static end = "end";
                    static kind = "kind";
                    static redefinedConnector = "redefinedConnector";
                    static type = "type";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Connector_Uri = "dm:///uml.types.internal.datenmeister/#Connector";
                export class _ConnectorEnd
                {
                    static definingEnd = "definingEnd";
                    static partWithPort = "partWithPort";
                    static role = "role";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ConnectorEnd_Uri = "dm:///uml.types.internal.datenmeister/#ConnectorEnd";
                export class _EncapsulatedClassifier
                {
                    static ownedPort = "ownedPort";
                    static ownedAttribute = "ownedAttribute";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __EncapsulatedClassifier_Uri = "dm:///uml.types.internal.datenmeister/#EncapsulatedClassifier";
                export class _Port
                {
                    static isBehavior = "isBehavior";
                    static isConjugated = "isConjugated";
                    static isService = "isService";
                    static protocol = "protocol";
                    static provided = "provided";
                    static redefinedPort = "redefinedPort";
                    static required = "required";
                    static aggregation = "aggregation";
                    static association = "association";
                    static associationEnd = "associationEnd";
                    static _class_ = "class";
                    static datatype = "datatype";
                    static defaultValue = "defaultValue";
                    static _interface_ = "interface";
                    static isComposite = "isComposite";
                    static isDerived = "isDerived";
                    static isDerivedUnion = "isDerivedUnion";
                    static isID = "isID";
                    static opposite = "opposite";
                    static owningAssociation = "owningAssociation";
                    static qualifier = "qualifier";
                    static redefinedProperty = "redefinedProperty";
                    static subsettedProperty = "subsettedProperty";
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static isReadOnly = "isReadOnly";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Port_Uri = "dm:///uml.types.internal.datenmeister/#Port";
                export class _StructuredClassifier
                {
                    static ownedAttribute = "ownedAttribute";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __StructuredClassifier_Uri = "dm:///uml.types.internal.datenmeister/#StructuredClassifier";
                export namespace _ConnectorKind
                {
                    export const assembly = "assembly";
                    export const delegation = "delegation";
                }

                export enum ___ConnectorKind
                {
                    assembly,
                    delegation
                }

        }

        export namespace _StateMachines
        {
                export class _ConnectionPointReference
                {
                    static entry = "entry";
                    static exit = "exit";
                    static state = "state";
                    static container = "container";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ConnectionPointReference_Uri = "dm:///uml.types.internal.datenmeister/#ConnectionPointReference";
                export class _FinalState
                {
                    static connection = "connection";
                    static connectionPoint = "connectionPoint";
                    static deferrableTrigger = "deferrableTrigger";
                    static doActivity = "doActivity";
                    static entry = "entry";
                    static exit = "exit";
                    static isComposite = "isComposite";
                    static isOrthogonal = "isOrthogonal";
                    static isSimple = "isSimple";
                    static isSubmachineState = "isSubmachineState";
                    static redefinedState = "redefinedState";
                    static redefinitionContext = "redefinitionContext";
                    static region = "region";
                    static stateInvariant = "stateInvariant";
                    static submachine = "submachine";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static container = "container";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                }

                export const __FinalState_Uri = "dm:///uml.types.internal.datenmeister/#FinalState";
                export class _ProtocolConformance
                {
                    static generalMachine = "generalMachine";
                    static specificMachine = "specificMachine";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ProtocolConformance_Uri = "dm:///uml.types.internal.datenmeister/#ProtocolConformance";
                export class _ProtocolStateMachine
                {
                    static conformance = "conformance";
                    static connectionPoint = "connectionPoint";
                    static extendedStateMachine = "extendedStateMachine";
                    static region = "region";
                    static submachineState = "submachineState";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __ProtocolStateMachine_Uri = "dm:///uml.types.internal.datenmeister/#ProtocolStateMachine";
                export class _ProtocolTransition
                {
                    static postCondition = "postCondition";
                    static preCondition = "preCondition";
                    static referred = "referred";
                    static container = "container";
                    static effect = "effect";
                    static guard = "guard";
                    static kind = "kind";
                    static redefinedTransition = "redefinedTransition";
                    static redefinitionContext = "redefinitionContext";
                    static source = "source";
                    static target = "target";
                    static trigger = "trigger";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                }

                export const __ProtocolTransition_Uri = "dm:///uml.types.internal.datenmeister/#ProtocolTransition";
                export class _Pseudostate
                {
                    static kind = "kind";
                    static state = "state";
                    static stateMachine = "stateMachine";
                    static container = "container";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Pseudostate_Uri = "dm:///uml.types.internal.datenmeister/#Pseudostate";
                export class _Region
                {
                    static extendedRegion = "extendedRegion";
                    static redefinitionContext = "redefinitionContext";
                    static state = "state";
                    static stateMachine = "stateMachine";
                    static subvertex = "subvertex";
                    static transition = "transition";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                }

                export const __Region_Uri = "dm:///uml.types.internal.datenmeister/#Region";
                export class _State
                {
                    static connection = "connection";
                    static connectionPoint = "connectionPoint";
                    static deferrableTrigger = "deferrableTrigger";
                    static doActivity = "doActivity";
                    static entry = "entry";
                    static exit = "exit";
                    static isComposite = "isComposite";
                    static isOrthogonal = "isOrthogonal";
                    static isSimple = "isSimple";
                    static isSubmachineState = "isSubmachineState";
                    static redefinedState = "redefinedState";
                    static redefinitionContext = "redefinitionContext";
                    static region = "region";
                    static stateInvariant = "stateInvariant";
                    static submachine = "submachine";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static container = "container";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                }

                export const __State_Uri = "dm:///uml.types.internal.datenmeister/#State";
                export class _StateMachine
                {
                    static connectionPoint = "connectionPoint";
                    static extendedStateMachine = "extendedStateMachine";
                    static region = "region";
                    static submachineState = "submachineState";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __StateMachine_Uri = "dm:///uml.types.internal.datenmeister/#StateMachine";
                export class _Transition
                {
                    static container = "container";
                    static effect = "effect";
                    static guard = "guard";
                    static kind = "kind";
                    static redefinedTransition = "redefinedTransition";
                    static redefinitionContext = "redefinitionContext";
                    static source = "source";
                    static target = "target";
                    static trigger = "trigger";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                }

                export const __Transition_Uri = "dm:///uml.types.internal.datenmeister/#Transition";
                export class _Vertex
                {
                    static container = "container";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Vertex_Uri = "dm:///uml.types.internal.datenmeister/#Vertex";
                export namespace _PseudostateKind
                {
                    export const initial = "initial";
                    export const deepHistory = "deepHistory";
                    export const shallowHistory = "shallowHistory";
                    export const join = "join";
                    export const fork = "fork";
                    export const junction = "junction";
                    export const choice = "choice";
                    export const entryPoint = "entryPoint";
                    export const exitPoint = "exitPoint";
                    export const terminate = "terminate";
                }

                export enum ___PseudostateKind
                {
                    initial,
                    deepHistory,
                    shallowHistory,
                    join,
                    fork,
                    junction,
                    choice,
                    entryPoint,
                    exitPoint,
                    terminate
                }

                export namespace _TransitionKind
                {
                    export const internal = "internal";
                    export const local = "local";
                    export const external = "external";
                }

                export enum ___TransitionKind
                {
                    internal,
                    local,
                    external
                }

        }

        export namespace _SimpleClassifiers
        {
                export class _BehavioredClassifier
                {
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __BehavioredClassifier_Uri = "dm:///uml.types.internal.datenmeister/#BehavioredClassifier";
                export class _DataType
                {
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __DataType_Uri = "dm:///uml.types.internal.datenmeister/#DataType";
                export class _Enumeration
                {
                    static ownedLiteral = "ownedLiteral";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Enumeration_Uri = "dm:///uml.types.internal.datenmeister/#Enumeration";
                export class _EnumerationLiteral
                {
                    static classifier = "classifier";
                    static enumeration = "enumeration";
                    static slot = "slot";
                    static specification = "specification";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __EnumerationLiteral_Uri = "dm:///uml.types.internal.datenmeister/#EnumerationLiteral";
                export class _Interface
                {
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static protocol = "protocol";
                    static redefinedInterface = "redefinedInterface";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Interface_Uri = "dm:///uml.types.internal.datenmeister/#Interface";
                export class _InterfaceRealization
                {
                    static contract = "contract";
                    static implementingClassifier = "implementingClassifier";
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __InterfaceRealization_Uri = "dm:///uml.types.internal.datenmeister/#InterfaceRealization";
                export class _PrimitiveType
                {
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __PrimitiveType_Uri = "dm:///uml.types.internal.datenmeister/#PrimitiveType";
                export class _Reception
                {
                    static signal = "signal";
                    static concurrency = "concurrency";
                    static isAbstract = "isAbstract";
                    static method = "method";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static raisedException = "raisedException";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __Reception_Uri = "dm:///uml.types.internal.datenmeister/#Reception";
                export class _Signal
                {
                    static ownedAttribute = "ownedAttribute";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Signal_Uri = "dm:///uml.types.internal.datenmeister/#Signal";
        }

        export namespace _Packages
        {
                export class _Extension
                {
                    static isRequired = "isRequired";
                    static metaclass = "metaclass";
                    static ownedEnd = "ownedEnd";
                    static endType = "endType";
                    static isDerived = "isDerived";
                    static memberEnd = "memberEnd";
                    static navigableOwnedEnd = "navigableOwnedEnd";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Extension_Uri = "dm:///uml.types.internal.datenmeister/#Extension";
                export class _ExtensionEnd
                {
                    static lower = "lower";
                    static type = "type";
                    static aggregation = "aggregation";
                    static association = "association";
                    static associationEnd = "associationEnd";
                    static _class_ = "class";
                    static datatype = "datatype";
                    static defaultValue = "defaultValue";
                    static _interface_ = "interface";
                    static isComposite = "isComposite";
                    static isDerived = "isDerived";
                    static isDerivedUnion = "isDerivedUnion";
                    static isID = "isID";
                    static opposite = "opposite";
                    static owningAssociation = "owningAssociation";
                    static qualifier = "qualifier";
                    static redefinedProperty = "redefinedProperty";
                    static subsettedProperty = "subsettedProperty";
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static isReadOnly = "isReadOnly";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ExtensionEnd_Uri = "dm:///uml.types.internal.datenmeister/#ExtensionEnd";
                export class _Image
                {
                    static content = "content";
                    static format = "format";
                    static location = "location";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Image_Uri = "dm:///uml.types.internal.datenmeister/#Image";
                export class _Model
                {
                    static viewpoint = "viewpoint";
                    static URI = "URI";
                    static nestedPackage = "nestedPackage";
                    static nestingPackage = "nestingPackage";
                    static ownedStereotype = "ownedStereotype";
                    static ownedType = "ownedType";
                    static packageMerge = "packageMerge";
                    static packagedElement = "packagedElement";
                    static profileApplication = "profileApplication";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __Model_Uri = "dm:///uml.types.internal.datenmeister/#Model";
                export class _Package
                {
                    static URI = "URI";
                    static nestedPackage = "nestedPackage";
                    static nestingPackage = "nestingPackage";
                    static ownedStereotype = "ownedStereotype";
                    static ownedType = "ownedType";
                    static packageMerge = "packageMerge";
                    static packagedElement = "packagedElement";
                    static profileApplication = "profileApplication";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __Package_Uri = "dm:///uml.types.internal.datenmeister/#Package";
                export class _PackageMerge
                {
                    static mergedPackage = "mergedPackage";
                    static receivingPackage = "receivingPackage";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __PackageMerge_Uri = "dm:///uml.types.internal.datenmeister/#PackageMerge";
                export class _Profile
                {
                    static metaclassReference = "metaclassReference";
                    static metamodelReference = "metamodelReference";
                    static URI = "URI";
                    static nestedPackage = "nestedPackage";
                    static nestingPackage = "nestingPackage";
                    static ownedStereotype = "ownedStereotype";
                    static ownedType = "ownedType";
                    static packageMerge = "packageMerge";
                    static packagedElement = "packagedElement";
                    static profileApplication = "profileApplication";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __Profile_Uri = "dm:///uml.types.internal.datenmeister/#Profile";
                export class _ProfileApplication
                {
                    static appliedProfile = "appliedProfile";
                    static applyingPackage = "applyingPackage";
                    static isStrict = "isStrict";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ProfileApplication_Uri = "dm:///uml.types.internal.datenmeister/#ProfileApplication";
                export class _Stereotype
                {
                    static icon = "icon";
                    static profile = "profile";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Stereotype_Uri = "dm:///uml.types.internal.datenmeister/#Stereotype";
        }

        export namespace _Interactions
        {
                export class _ActionExecutionSpecification
                {
                    static action = "action";
                    static finish = "finish";
                    static start = "start";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ActionExecutionSpecification_Uri = "dm:///uml.types.internal.datenmeister/#ActionExecutionSpecification";
                export class _BehaviorExecutionSpecification
                {
                    static behavior = "behavior";
                    static finish = "finish";
                    static start = "start";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __BehaviorExecutionSpecification_Uri = "dm:///uml.types.internal.datenmeister/#BehaviorExecutionSpecification";
                export class _CombinedFragment
                {
                    static cfragmentGate = "cfragmentGate";
                    static interactionOperator = "interactionOperator";
                    static operand = "operand";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CombinedFragment_Uri = "dm:///uml.types.internal.datenmeister/#CombinedFragment";
                export class _ConsiderIgnoreFragment
                {
                    static message = "message";
                    static cfragmentGate = "cfragmentGate";
                    static interactionOperator = "interactionOperator";
                    static operand = "operand";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ConsiderIgnoreFragment_Uri = "dm:///uml.types.internal.datenmeister/#ConsiderIgnoreFragment";
                export class _Continuation
                {
                    static setting = "setting";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Continuation_Uri = "dm:///uml.types.internal.datenmeister/#Continuation";
                export class _DestructionOccurrenceSpecification
                {
                    static message = "message";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static covered = "covered";
                    static toAfter = "toAfter";
                    static toBefore = "toBefore";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                }

                export const __DestructionOccurrenceSpecification_Uri = "dm:///uml.types.internal.datenmeister/#DestructionOccurrenceSpecification";
                export class _ExecutionOccurrenceSpecification
                {
                    static execution = "execution";
                    static covered = "covered";
                    static toAfter = "toAfter";
                    static toBefore = "toBefore";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ExecutionOccurrenceSpecification_Uri = "dm:///uml.types.internal.datenmeister/#ExecutionOccurrenceSpecification";
                export class _ExecutionSpecification
                {
                    static finish = "finish";
                    static start = "start";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ExecutionSpecification_Uri = "dm:///uml.types.internal.datenmeister/#ExecutionSpecification";
                export class _Gate
                {
                    static message = "message";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Gate_Uri = "dm:///uml.types.internal.datenmeister/#Gate";
                export class _GeneralOrdering
                {
                    static after = "after";
                    static before = "before";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __GeneralOrdering_Uri = "dm:///uml.types.internal.datenmeister/#GeneralOrdering";
                export class _Interaction
                {
                    static action = "action";
                    static formalGate = "formalGate";
                    static fragment = "fragment";
                    static lifeline = "lifeline";
                    static message = "message";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Interaction_Uri = "dm:///uml.types.internal.datenmeister/#Interaction";
                export class _InteractionConstraint
                {
                    static maxint = "maxint";
                    static minint = "minint";
                    static constrainedElement = "constrainedElement";
                    static context = "context";
                    static specification = "specification";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __InteractionConstraint_Uri = "dm:///uml.types.internal.datenmeister/#InteractionConstraint";
                export class _InteractionFragment
                {
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __InteractionFragment_Uri = "dm:///uml.types.internal.datenmeister/#InteractionFragment";
                export class _InteractionOperand
                {
                    static fragment = "fragment";
                    static guard = "guard";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __InteractionOperand_Uri = "dm:///uml.types.internal.datenmeister/#InteractionOperand";
                export class _InteractionUse
                {
                    static actualGate = "actualGate";
                    static argument = "argument";
                    static refersTo = "refersTo";
                    static returnValue = "returnValue";
                    static returnValueRecipient = "returnValueRecipient";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __InteractionUse_Uri = "dm:///uml.types.internal.datenmeister/#InteractionUse";
                export class _Lifeline
                {
                    static coveredBy = "coveredBy";
                    static decomposedAs = "decomposedAs";
                    static interaction = "interaction";
                    static represents = "represents";
                    static selector = "selector";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Lifeline_Uri = "dm:///uml.types.internal.datenmeister/#Lifeline";
                export class _Message
                {
                    static argument = "argument";
                    static connector = "connector";
                    static interaction = "interaction";
                    static messageKind = "messageKind";
                    static messageSort = "messageSort";
                    static receiveEvent = "receiveEvent";
                    static sendEvent = "sendEvent";
                    static signature = "signature";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Message_Uri = "dm:///uml.types.internal.datenmeister/#Message";
                export class _MessageEnd
                {
                    static message = "message";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __MessageEnd_Uri = "dm:///uml.types.internal.datenmeister/#MessageEnd";
                export class _MessageOccurrenceSpecification
                {
                    static message = "message";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static covered = "covered";
                    static toAfter = "toAfter";
                    static toBefore = "toBefore";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                }

                export const __MessageOccurrenceSpecification_Uri = "dm:///uml.types.internal.datenmeister/#MessageOccurrenceSpecification";
                export class _OccurrenceSpecification
                {
                    static covered = "covered";
                    static toAfter = "toAfter";
                    static toBefore = "toBefore";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __OccurrenceSpecification_Uri = "dm:///uml.types.internal.datenmeister/#OccurrenceSpecification";
                export class _PartDecomposition
                {
                    static actualGate = "actualGate";
                    static argument = "argument";
                    static refersTo = "refersTo";
                    static returnValue = "returnValue";
                    static returnValueRecipient = "returnValueRecipient";
                    static covered = "covered";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __PartDecomposition_Uri = "dm:///uml.types.internal.datenmeister/#PartDecomposition";
                export class _StateInvariant
                {
                    static covered = "covered";
                    static invariant = "invariant";
                    static enclosingInteraction = "enclosingInteraction";
                    static enclosingOperand = "enclosingOperand";
                    static generalOrdering = "generalOrdering";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __StateInvariant_Uri = "dm:///uml.types.internal.datenmeister/#StateInvariant";
                export namespace _InteractionOperatorKind
                {
                    export const seq = "seq";
                    export const alt = "alt";
                    export const opt = "opt";
                    export const _break_ = "break";
                    export const par = "par";
                    export const strict = "strict";
                    export const loop = "loop";
                    export const critical = "critical";
                    export const neg = "neg";
                    export const assert = "assert";
                    export const ignore = "ignore";
                    export const consider = "consider";
                }

                export enum ___InteractionOperatorKind
                {
                    seq,
                    alt,
                    opt,
                    _break_,
                    par,
                    strict,
                    loop,
                    critical,
                    neg,
                    assert,
                    ignore,
                    consider
                }

                export namespace _MessageKind
                {
                    export const complete = "complete";
                    export const lost = "lost";
                    export const found = "found";
                    export const unknown = "unknown";
                }

                export enum ___MessageKind
                {
                    complete,
                    lost,
                    found,
                    unknown
                }

                export namespace _MessageSort
                {
                    export const synchCall = "synchCall";
                    export const asynchCall = "asynchCall";
                    export const asynchSignal = "asynchSignal";
                    export const createMessage = "createMessage";
                    export const deleteMessage = "deleteMessage";
                    export const reply = "reply";
                }

                export enum ___MessageSort
                {
                    synchCall,
                    asynchCall,
                    asynchSignal,
                    createMessage,
                    deleteMessage,
                    reply
                }

        }

        export namespace _InformationFlows
        {
                export class _InformationFlow
                {
                    static conveyed = "conveyed";
                    static informationSource = "informationSource";
                    static informationTarget = "informationTarget";
                    static realization = "realization";
                    static realizingActivityEdge = "realizingActivityEdge";
                    static realizingConnector = "realizingConnector";
                    static realizingMessage = "realizingMessage";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __InformationFlow_Uri = "dm:///uml.types.internal.datenmeister/#InformationFlow";
                export class _InformationItem
                {
                    static represented = "represented";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __InformationItem_Uri = "dm:///uml.types.internal.datenmeister/#InformationItem";
        }

        export namespace _Deployments
        {
                export class _Artifact
                {
                    static fileName = "fileName";
                    static manifestation = "manifestation";
                    static nestedArtifact = "nestedArtifact";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Artifact_Uri = "dm:///uml.types.internal.datenmeister/#Artifact";
                export class _CommunicationPath
                {
                    static endType = "endType";
                    static isDerived = "isDerived";
                    static memberEnd = "memberEnd";
                    static navigableOwnedEnd = "navigableOwnedEnd";
                    static ownedEnd = "ownedEnd";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __CommunicationPath_Uri = "dm:///uml.types.internal.datenmeister/#CommunicationPath";
                export class _DeployedArtifact
                {
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DeployedArtifact_Uri = "dm:///uml.types.internal.datenmeister/#DeployedArtifact";
                export class _Deployment
                {
                    static configuration = "configuration";
                    static deployedArtifact = "deployedArtifact";
                    static location = "location";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Deployment_Uri = "dm:///uml.types.internal.datenmeister/#Deployment";
                export class _DeploymentSpecification
                {
                    static deployment = "deployment";
                    static deploymentLocation = "deploymentLocation";
                    static executionLocation = "executionLocation";
                    static fileName = "fileName";
                    static manifestation = "manifestation";
                    static nestedArtifact = "nestedArtifact";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __DeploymentSpecification_Uri = "dm:///uml.types.internal.datenmeister/#DeploymentSpecification";
                export class _DeploymentTarget
                {
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DeploymentTarget_Uri = "dm:///uml.types.internal.datenmeister/#DeploymentTarget";
                export class _Device
                {
                    static nestedNode = "nestedNode";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                }

                export const __Device_Uri = "dm:///uml.types.internal.datenmeister/#Device";
                export class _ExecutionEnvironment
                {
                    static nestedNode = "nestedNode";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                }

                export const __ExecutionEnvironment_Uri = "dm:///uml.types.internal.datenmeister/#ExecutionEnvironment";
                export class _Manifestation
                {
                    static utilizedElement = "utilizedElement";
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Manifestation_Uri = "dm:///uml.types.internal.datenmeister/#Manifestation";
                export class _Node
                {
                    static nestedNode = "nestedNode";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                }

                export const __Node_Uri = "dm:///uml.types.internal.datenmeister/#Node";
        }

        export namespace _CommonStructure
        {
                export class _Abstraction
                {
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Abstraction_Uri = "dm:///uml.types.internal.datenmeister/#Abstraction";
                export class _Comment
                {
                    static annotatedElement = "annotatedElement";
                    static body = "body";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Comment_Uri = "dm:///uml.types.internal.datenmeister/#Comment";
                export class _Constraint
                {
                    static constrainedElement = "constrainedElement";
                    static context = "context";
                    static specification = "specification";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Constraint_Uri = "dm:///uml.types.internal.datenmeister/#Constraint";
                export class _Dependency
                {
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Dependency_Uri = "dm:///uml.types.internal.datenmeister/#Dependency";
                export class _DirectedRelationship
                {
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DirectedRelationship_Uri = "dm:///uml.types.internal.datenmeister/#DirectedRelationship";
                export class _Element
                {
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Element_Uri = "dm:///uml.types.internal.datenmeister/#Element";
                export class _ElementImport
                {
                    static alias = "alias";
                    static importedElement = "importedElement";
                    static importingNamespace = "importingNamespace";
                    static visibility = "visibility";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ElementImport_Uri = "dm:///uml.types.internal.datenmeister/#ElementImport";
                export class _MultiplicityElement
                {
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __MultiplicityElement_Uri = "dm:///uml.types.internal.datenmeister/#MultiplicityElement";
                export class _NamedElement
                {
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __NamedElement_Uri = "dm:///uml.types.internal.datenmeister/#NamedElement";
                export class _Namespace
                {
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Namespace_Uri = "dm:///uml.types.internal.datenmeister/#Namespace";
                export class _PackageableElement
                {
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __PackageableElement_Uri = "dm:///uml.types.internal.datenmeister/#PackageableElement";
                export class _PackageImport
                {
                    static importedPackage = "importedPackage";
                    static importingNamespace = "importingNamespace";
                    static visibility = "visibility";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __PackageImport_Uri = "dm:///uml.types.internal.datenmeister/#PackageImport";
                export class _ParameterableElement
                {
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ParameterableElement_Uri = "dm:///uml.types.internal.datenmeister/#ParameterableElement";
                export class _Realization
                {
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Realization_Uri = "dm:///uml.types.internal.datenmeister/#Realization";
                export class _Relationship
                {
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Relationship_Uri = "dm:///uml.types.internal.datenmeister/#Relationship";
                export class _TemplateableElement
                {
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TemplateableElement_Uri = "dm:///uml.types.internal.datenmeister/#TemplateableElement";
                export class _TemplateBinding
                {
                    static boundElement = "boundElement";
                    static parameterSubstitution = "parameterSubstitution";
                    static signature = "signature";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TemplateBinding_Uri = "dm:///uml.types.internal.datenmeister/#TemplateBinding";
                export class _TemplateParameter
                {
                    static _default_ = "default";
                    static ownedDefault = "ownedDefault";
                    static ownedParameteredElement = "ownedParameteredElement";
                    static parameteredElement = "parameteredElement";
                    static signature = "signature";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TemplateParameter_Uri = "dm:///uml.types.internal.datenmeister/#TemplateParameter";
                export class _TemplateParameterSubstitution
                {
                    static actual = "actual";
                    static formal = "formal";
                    static ownedActual = "ownedActual";
                    static templateBinding = "templateBinding";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TemplateParameterSubstitution_Uri = "dm:///uml.types.internal.datenmeister/#TemplateParameterSubstitution";
                export class _TemplateSignature
                {
                    static ownedParameter = "ownedParameter";
                    static parameter = "parameter";
                    static template = "template";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TemplateSignature_Uri = "dm:///uml.types.internal.datenmeister/#TemplateSignature";
                export class _Type
                {
                    static _package_ = "package";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Type_Uri = "dm:///uml.types.internal.datenmeister/#Type";
                export class _TypedElement
                {
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TypedElement_Uri = "dm:///uml.types.internal.datenmeister/#TypedElement";
                export class _Usage
                {
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Usage_Uri = "dm:///uml.types.internal.datenmeister/#Usage";
                export namespace _VisibilityKind
                {
                    export const _public_ = "public";
                    export const _private_ = "private";
                    export const _protected_ = "protected";
                    export const _package_ = "package";
                }

                export enum ___VisibilityKind
                {
                    _public_,
                    _private_,
                    _protected_,
                    _package_
                }

        }

        export namespace _CommonBehavior
        {
                export class _AnyReceiveEvent
                {
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __AnyReceiveEvent_Uri = "dm:///uml.types.internal.datenmeister/#AnyReceiveEvent";
                export class _Behavior
                {
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __Behavior_Uri = "dm:///uml.types.internal.datenmeister/#Behavior";
                export class _CallEvent
                {
                    static operation = "operation";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __CallEvent_Uri = "dm:///uml.types.internal.datenmeister/#CallEvent";
                export class _ChangeEvent
                {
                    static changeExpression = "changeExpression";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __ChangeEvent_Uri = "dm:///uml.types.internal.datenmeister/#ChangeEvent";
                export class _Event
                {
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Event_Uri = "dm:///uml.types.internal.datenmeister/#Event";
                export class _FunctionBehavior
                {
                    static body = "body";
                    static language = "language";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __FunctionBehavior_Uri = "dm:///uml.types.internal.datenmeister/#FunctionBehavior";
                export class _MessageEvent
                {
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __MessageEvent_Uri = "dm:///uml.types.internal.datenmeister/#MessageEvent";
                export class _OpaqueBehavior
                {
                    static body = "body";
                    static language = "language";
                    static context = "context";
                    static isReentrant = "isReentrant";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static specification = "specification";
                    static redefinedBehavior = "redefinedBehavior";
                    static extension = "extension";
                    static isAbstract = "isAbstract";
                    static isActive = "isActive";
                    static nestedClassifier = "nestedClassifier";
                    static ownedAttribute = "ownedAttribute";
                    static ownedOperation = "ownedOperation";
                    static ownedReception = "ownedReception";
                    static superClass = "superClass";
                    static classifierBehavior = "classifierBehavior";
                    static interfaceRealization = "interfaceRealization";
                    static ownedBehavior = "ownedBehavior";
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static ownedPort = "ownedPort";
                    static ownedConnector = "ownedConnector";
                    static part = "part";
                    static role = "role";
                }

                export const __OpaqueBehavior_Uri = "dm:///uml.types.internal.datenmeister/#OpaqueBehavior";
                export class _SignalEvent
                {
                    static signal = "signal";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __SignalEvent_Uri = "dm:///uml.types.internal.datenmeister/#SignalEvent";
                export class _TimeEvent
                {
                    static isRelative = "isRelative";
                    static when = "when";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __TimeEvent_Uri = "dm:///uml.types.internal.datenmeister/#TimeEvent";
                export class _Trigger
                {
                    static event = "event";
                    static port = "port";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Trigger_Uri = "dm:///uml.types.internal.datenmeister/#Trigger";
        }

        export namespace _Classification
        {
                export class _Substitution
                {
                    static contract = "contract";
                    static substitutingClassifier = "substitutingClassifier";
                    static mapping = "mapping";
                    static client = "client";
                    static supplier = "supplier";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __Substitution_Uri = "dm:///uml.types.internal.datenmeister/#Substitution";
                export class _BehavioralFeature
                {
                    static concurrency = "concurrency";
                    static isAbstract = "isAbstract";
                    static method = "method";
                    static ownedParameter = "ownedParameter";
                    static ownedParameterSet = "ownedParameterSet";
                    static raisedException = "raisedException";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __BehavioralFeature_Uri = "dm:///uml.types.internal.datenmeister/#BehavioralFeature";
                export class _Classifier
                {
                    static attribute = "attribute";
                    static collaborationUse = "collaborationUse";
                    static feature = "feature";
                    static general = "general";
                    static generalization = "generalization";
                    static inheritedMember = "inheritedMember";
                    static isAbstract = "isAbstract";
                    static isFinalSpecialization = "isFinalSpecialization";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static ownedUseCase = "ownedUseCase";
                    static powertypeExtent = "powertypeExtent";
                    static redefinedClassifier = "redefinedClassifier";
                    static representation = "representation";
                    static substitution = "substitution";
                    static templateParameter = "templateParameter";
                    static useCase = "useCase";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static _package_ = "package";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateBinding = "templateBinding";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Classifier_Uri = "dm:///uml.types.internal.datenmeister/#Classifier";
                export class _ClassifierTemplateParameter
                {
                    static allowSubstitutable = "allowSubstitutable";
                    static constrainingClassifier = "constrainingClassifier";
                    static parameteredElement = "parameteredElement";
                    static _default_ = "default";
                    static ownedDefault = "ownedDefault";
                    static ownedParameteredElement = "ownedParameteredElement";
                    static signature = "signature";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ClassifierTemplateParameter_Uri = "dm:///uml.types.internal.datenmeister/#ClassifierTemplateParameter";
                export class _Feature
                {
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Feature_Uri = "dm:///uml.types.internal.datenmeister/#Feature";
                export class _Generalization
                {
                    static general = "general";
                    static generalizationSet = "generalizationSet";
                    static isSubstitutable = "isSubstitutable";
                    static specific = "specific";
                    static source = "source";
                    static target = "target";
                    static relatedElement = "relatedElement";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Generalization_Uri = "dm:///uml.types.internal.datenmeister/#Generalization";
                export class _GeneralizationSet
                {
                    static generalization = "generalization";
                    static isCovering = "isCovering";
                    static isDisjoint = "isDisjoint";
                    static powertype = "powertype";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                }

                export const __GeneralizationSet_Uri = "dm:///uml.types.internal.datenmeister/#GeneralizationSet";
                export class _InstanceSpecification
                {
                    static classifier = "classifier";
                    static slot = "slot";
                    static specification = "specification";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __InstanceSpecification_Uri = "dm:///uml.types.internal.datenmeister/#InstanceSpecification";
                export class _InstanceValue
                {
                    static instance = "instance";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static templateParameter = "templateParameter";
                }

                export const __InstanceValue_Uri = "dm:///uml.types.internal.datenmeister/#InstanceValue";
                export class _Operation
                {
                    static bodyCondition = "bodyCondition";
                    static _class_ = "class";
                    static datatype = "datatype";
                    static _interface_ = "interface";
                    static isOrdered = "isOrdered";
                    static isQuery = "isQuery";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static ownedParameter = "ownedParameter";
                    static postcondition = "postcondition";
                    static precondition = "precondition";
                    static raisedException = "raisedException";
                    static redefinedOperation = "redefinedOperation";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static upper = "upper";
                    static ownedTemplateSignature = "ownedTemplateSignature";
                    static templateBinding = "templateBinding";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static concurrency = "concurrency";
                    static isAbstract = "isAbstract";
                    static method = "method";
                    static ownedParameterSet = "ownedParameterSet";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                }

                export const __Operation_Uri = "dm:///uml.types.internal.datenmeister/#Operation";
                export class _OperationTemplateParameter
                {
                    static parameteredElement = "parameteredElement";
                    static _default_ = "default";
                    static ownedDefault = "ownedDefault";
                    static ownedParameteredElement = "ownedParameteredElement";
                    static signature = "signature";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __OperationTemplateParameter_Uri = "dm:///uml.types.internal.datenmeister/#OperationTemplateParameter";
                export class _Parameter
                {
                    static _default_ = "default";
                    static defaultValue = "defaultValue";
                    static direction = "direction";
                    static effect = "effect";
                    static isException = "isException";
                    static isStream = "isStream";
                    static operation = "operation";
                    static parameterSet = "parameterSet";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static owningTemplateParameter = "owningTemplateParameter";
                }

                export const __Parameter_Uri = "dm:///uml.types.internal.datenmeister/#Parameter";
                export class _ParameterSet
                {
                    static condition = "condition";
                    static parameter = "parameter";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ParameterSet_Uri = "dm:///uml.types.internal.datenmeister/#ParameterSet";
                export class _Property
                {
                    static aggregation = "aggregation";
                    static association = "association";
                    static associationEnd = "associationEnd";
                    static _class_ = "class";
                    static datatype = "datatype";
                    static defaultValue = "defaultValue";
                    static _interface_ = "interface";
                    static isComposite = "isComposite";
                    static isDerived = "isDerived";
                    static isDerivedUnion = "isDerivedUnion";
                    static isID = "isID";
                    static opposite = "opposite";
                    static owningAssociation = "owningAssociation";
                    static qualifier = "qualifier";
                    static redefinedProperty = "redefinedProperty";
                    static subsettedProperty = "subsettedProperty";
                    static end = "end";
                    static templateParameter = "templateParameter";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static owningTemplateParameter = "owningTemplateParameter";
                    static deployedElement = "deployedElement";
                    static deployment = "deployment";
                    static isReadOnly = "isReadOnly";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __Property_Uri = "dm:///uml.types.internal.datenmeister/#Property";
                export class _RedefinableElement
                {
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __RedefinableElement_Uri = "dm:///uml.types.internal.datenmeister/#RedefinableElement";
                export class _RedefinableTemplateSignature
                {
                    static classifier = "classifier";
                    static extendedSignature = "extendedSignature";
                    static inheritedParameter = "inheritedParameter";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static ownedParameter = "ownedParameter";
                    static parameter = "parameter";
                    static template = "template";
                }

                export const __RedefinableTemplateSignature_Uri = "dm:///uml.types.internal.datenmeister/#RedefinableTemplateSignature";
                export class _Slot
                {
                    static definingFeature = "definingFeature";
                    static owningInstance = "owningInstance";
                    static value = "value";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Slot_Uri = "dm:///uml.types.internal.datenmeister/#Slot";
                export class _StructuralFeature
                {
                    static isReadOnly = "isReadOnly";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static featuringClassifier = "featuringClassifier";
                    static isStatic = "isStatic";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __StructuralFeature_Uri = "dm:///uml.types.internal.datenmeister/#StructuralFeature";
                export namespace _AggregationKind
                {
                    export const none = "none";
                    export const shared = "shared";
                    export const composite = "composite";
                }

                export enum ___AggregationKind
                {
                    none,
                    shared,
                    composite
                }

                export namespace _CallConcurrencyKind
                {
                    export const sequential = "sequential";
                    export const guarded = "guarded";
                    export const concurrent = "concurrent";
                }

                export enum ___CallConcurrencyKind
                {
                    sequential,
                    guarded,
                    concurrent
                }

                export namespace _ParameterDirectionKind
                {
                    export const _in_ = "in";
                    export const inout = "inout";
                    export const out = "out";
                    export const _return_ = "return";
                }

                export enum ___ParameterDirectionKind
                {
                    _in_,
                    inout,
                    out,
                    _return_
                }

                export namespace _ParameterEffectKind
                {
                    export const create = "create";
                    export const read = "read";
                    export const update = "update";
                    export const _delete_ = "delete";
                }

                export enum ___ParameterEffectKind
                {
                    create,
                    read,
                    update,
                    _delete_
                }

        }

        export namespace _Actions
        {
                export class _ValueSpecificationAction
                {
                    static result = "result";
                    static value = "value";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ValueSpecificationAction_Uri = "dm:///uml.types.internal.datenmeister/#ValueSpecificationAction";
                export class _VariableAction
                {
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __VariableAction_Uri = "dm:///uml.types.internal.datenmeister/#VariableAction";
                export class _WriteLinkAction
                {
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __WriteLinkAction_Uri = "dm:///uml.types.internal.datenmeister/#WriteLinkAction";
                export class _WriteStructuralFeatureAction
                {
                    static result = "result";
                    static value = "value";
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __WriteStructuralFeatureAction_Uri = "dm:///uml.types.internal.datenmeister/#WriteStructuralFeatureAction";
                export class _WriteVariableAction
                {
                    static value = "value";
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __WriteVariableAction_Uri = "dm:///uml.types.internal.datenmeister/#WriteVariableAction";
                export namespace _ExpansionKind
                {
                    export const parallel = "parallel";
                    export const iterative = "iterative";
                    export const stream = "stream";
                }

                export enum ___ExpansionKind
                {
                    parallel,
                    iterative,
                    stream
                }

                export class _AcceptCallAction
                {
                    static returnInformation = "returnInformation";
                    static isUnmarshall = "isUnmarshall";
                    static result = "result";
                    static trigger = "trigger";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __AcceptCallAction_Uri = "dm:///uml.types.internal.datenmeister/#AcceptCallAction";
                export class _AcceptEventAction
                {
                    static isUnmarshall = "isUnmarshall";
                    static result = "result";
                    static trigger = "trigger";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __AcceptEventAction_Uri = "dm:///uml.types.internal.datenmeister/#AcceptEventAction";
                export class _Action
                {
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Action_Uri = "dm:///uml.types.internal.datenmeister/#Action";
                export class _ActionInputPin
                {
                    static fromAction = "fromAction";
                    static isControl = "isControl";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __ActionInputPin_Uri = "dm:///uml.types.internal.datenmeister/#ActionInputPin";
                export class _AddStructuralFeatureValueAction
                {
                    static insertAt = "insertAt";
                    static isReplaceAll = "isReplaceAll";
                    static result = "result";
                    static value = "value";
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __AddStructuralFeatureValueAction_Uri = "dm:///uml.types.internal.datenmeister/#AddStructuralFeatureValueAction";
                export class _AddVariableValueAction
                {
                    static insertAt = "insertAt";
                    static isReplaceAll = "isReplaceAll";
                    static value = "value";
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __AddVariableValueAction_Uri = "dm:///uml.types.internal.datenmeister/#AddVariableValueAction";
                export class _BroadcastSignalAction
                {
                    static signal = "signal";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __BroadcastSignalAction_Uri = "dm:///uml.types.internal.datenmeister/#BroadcastSignalAction";
                export class _CallAction
                {
                    static isSynchronous = "isSynchronous";
                    static result = "result";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CallAction_Uri = "dm:///uml.types.internal.datenmeister/#CallAction";
                export class _CallBehaviorAction
                {
                    static behavior = "behavior";
                    static isSynchronous = "isSynchronous";
                    static result = "result";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CallBehaviorAction_Uri = "dm:///uml.types.internal.datenmeister/#CallBehaviorAction";
                export class _CallOperationAction
                {
                    static operation = "operation";
                    static target = "target";
                    static isSynchronous = "isSynchronous";
                    static result = "result";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CallOperationAction_Uri = "dm:///uml.types.internal.datenmeister/#CallOperationAction";
                export class _Clause
                {
                    static body = "body";
                    static bodyOutput = "bodyOutput";
                    static decider = "decider";
                    static predecessorClause = "predecessorClause";
                    static successorClause = "successorClause";
                    static test = "test";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __Clause_Uri = "dm:///uml.types.internal.datenmeister/#Clause";
                export class _ClearAssociationAction
                {
                    static association = "association";
                    static object = "object";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ClearAssociationAction_Uri = "dm:///uml.types.internal.datenmeister/#ClearAssociationAction";
                export class _ClearStructuralFeatureAction
                {
                    static result = "result";
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ClearStructuralFeatureAction_Uri = "dm:///uml.types.internal.datenmeister/#ClearStructuralFeatureAction";
                export class _ClearVariableAction
                {
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ClearVariableAction_Uri = "dm:///uml.types.internal.datenmeister/#ClearVariableAction";
                export class _ConditionalNode
                {
                    static clause = "clause";
                    static isAssured = "isAssured";
                    static isDeterminate = "isDeterminate";
                    static result = "result";
                    static activity = "activity";
                    static edge = "edge";
                    static mustIsolate = "mustIsolate";
                    static node = "node";
                    static structuredNodeInput = "structuredNodeInput";
                    static structuredNodeOutput = "structuredNodeOutput";
                    static variable = "variable";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ConditionalNode_Uri = "dm:///uml.types.internal.datenmeister/#ConditionalNode";
                export class _CreateLinkAction
                {
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CreateLinkAction_Uri = "dm:///uml.types.internal.datenmeister/#CreateLinkAction";
                export class _CreateLinkObjectAction
                {
                    static result = "result";
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CreateLinkObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#CreateLinkObjectAction";
                export class _CreateObjectAction
                {
                    static classifier = "classifier";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __CreateObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#CreateObjectAction";
                export class _DestroyLinkAction
                {
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DestroyLinkAction_Uri = "dm:///uml.types.internal.datenmeister/#DestroyLinkAction";
                export class _DestroyObjectAction
                {
                    static isDestroyLinks = "isDestroyLinks";
                    static isDestroyOwnedObjects = "isDestroyOwnedObjects";
                    static target = "target";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __DestroyObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#DestroyObjectAction";
                export class _ExpansionNode
                {
                    static regionAsInput = "regionAsInput";
                    static regionAsOutput = "regionAsOutput";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ExpansionNode_Uri = "dm:///uml.types.internal.datenmeister/#ExpansionNode";
                export class _ExpansionRegion
                {
                    static inputElement = "inputElement";
                    static mode = "mode";
                    static outputElement = "outputElement";
                    static activity = "activity";
                    static edge = "edge";
                    static mustIsolate = "mustIsolate";
                    static node = "node";
                    static structuredNodeInput = "structuredNodeInput";
                    static structuredNodeOutput = "structuredNodeOutput";
                    static variable = "variable";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __ExpansionRegion_Uri = "dm:///uml.types.internal.datenmeister/#ExpansionRegion";
                export class _InputPin
                {
                    static isControl = "isControl";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __InputPin_Uri = "dm:///uml.types.internal.datenmeister/#InputPin";
                export class _InvocationAction
                {
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __InvocationAction_Uri = "dm:///uml.types.internal.datenmeister/#InvocationAction";
                export class _LinkAction
                {
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __LinkAction_Uri = "dm:///uml.types.internal.datenmeister/#LinkAction";
                export class _LinkEndCreationData
                {
                    static insertAt = "insertAt";
                    static isReplaceAll = "isReplaceAll";
                    static end = "end";
                    static qualifier = "qualifier";
                    static value = "value";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __LinkEndCreationData_Uri = "dm:///uml.types.internal.datenmeister/#LinkEndCreationData";
                export class _LinkEndData
                {
                    static end = "end";
                    static qualifier = "qualifier";
                    static value = "value";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __LinkEndData_Uri = "dm:///uml.types.internal.datenmeister/#LinkEndData";
                export class _LinkEndDestructionData
                {
                    static destroyAt = "destroyAt";
                    static isDestroyDuplicates = "isDestroyDuplicates";
                    static end = "end";
                    static qualifier = "qualifier";
                    static value = "value";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __LinkEndDestructionData_Uri = "dm:///uml.types.internal.datenmeister/#LinkEndDestructionData";
                export class _LoopNode
                {
                    static bodyOutput = "bodyOutput";
                    static bodyPart = "bodyPart";
                    static decider = "decider";
                    static isTestedFirst = "isTestedFirst";
                    static loopVariable = "loopVariable";
                    static loopVariableInput = "loopVariableInput";
                    static result = "result";
                    static setupPart = "setupPart";
                    static test = "test";
                    static activity = "activity";
                    static edge = "edge";
                    static mustIsolate = "mustIsolate";
                    static node = "node";
                    static structuredNodeInput = "structuredNodeInput";
                    static structuredNodeOutput = "structuredNodeOutput";
                    static variable = "variable";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __LoopNode_Uri = "dm:///uml.types.internal.datenmeister/#LoopNode";
                export class _OpaqueAction
                {
                    static body = "body";
                    static inputValue = "inputValue";
                    static language = "language";
                    static outputValue = "outputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __OpaqueAction_Uri = "dm:///uml.types.internal.datenmeister/#OpaqueAction";
                export class _OutputPin
                {
                    static isControl = "isControl";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __OutputPin_Uri = "dm:///uml.types.internal.datenmeister/#OutputPin";
                export class _Pin
                {
                    static isControl = "isControl";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __Pin_Uri = "dm:///uml.types.internal.datenmeister/#Pin";
                export class _QualifierValue
                {
                    static qualifier = "qualifier";
                    static value = "value";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __QualifierValue_Uri = "dm:///uml.types.internal.datenmeister/#QualifierValue";
                export class _RaiseExceptionAction
                {
                    static exception = "exception";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __RaiseExceptionAction_Uri = "dm:///uml.types.internal.datenmeister/#RaiseExceptionAction";
                export class _ReadExtentAction
                {
                    static classifier = "classifier";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadExtentAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadExtentAction";
                export class _ReadIsClassifiedObjectAction
                {
                    static classifier = "classifier";
                    static isDirect = "isDirect";
                    static object = "object";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadIsClassifiedObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadIsClassifiedObjectAction";
                export class _ReadLinkAction
                {
                    static result = "result";
                    static endData = "endData";
                    static inputValue = "inputValue";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadLinkAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadLinkAction";
                export class _ReadLinkObjectEndAction
                {
                    static end = "end";
                    static object = "object";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadLinkObjectEndAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadLinkObjectEndAction";
                export class _ReadLinkObjectEndQualifierAction
                {
                    static object = "object";
                    static qualifier = "qualifier";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadLinkObjectEndQualifierAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadLinkObjectEndQualifierAction";
                export class _ReadSelfAction
                {
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadSelfAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadSelfAction";
                export class _ReadStructuralFeatureAction
                {
                    static result = "result";
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadStructuralFeatureAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadStructuralFeatureAction";
                export class _ReadVariableAction
                {
                    static result = "result";
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReadVariableAction_Uri = "dm:///uml.types.internal.datenmeister/#ReadVariableAction";
                export class _ReclassifyObjectAction
                {
                    static isReplaceAll = "isReplaceAll";
                    static newClassifier = "newClassifier";
                    static object = "object";
                    static oldClassifier = "oldClassifier";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReclassifyObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#ReclassifyObjectAction";
                export class _ReduceAction
                {
                    static collection = "collection";
                    static isOrdered = "isOrdered";
                    static reducer = "reducer";
                    static result = "result";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReduceAction_Uri = "dm:///uml.types.internal.datenmeister/#ReduceAction";
                export class _RemoveStructuralFeatureValueAction
                {
                    static isRemoveDuplicates = "isRemoveDuplicates";
                    static removeAt = "removeAt";
                    static result = "result";
                    static value = "value";
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __RemoveStructuralFeatureValueAction_Uri = "dm:///uml.types.internal.datenmeister/#RemoveStructuralFeatureValueAction";
                export class _RemoveVariableValueAction
                {
                    static isRemoveDuplicates = "isRemoveDuplicates";
                    static removeAt = "removeAt";
                    static value = "value";
                    static variable = "variable";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __RemoveVariableValueAction_Uri = "dm:///uml.types.internal.datenmeister/#RemoveVariableValueAction";
                export class _ReplyAction
                {
                    static replyToCall = "replyToCall";
                    static replyValue = "replyValue";
                    static returnInformation = "returnInformation";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __ReplyAction_Uri = "dm:///uml.types.internal.datenmeister/#ReplyAction";
                export class _SendObjectAction
                {
                    static request = "request";
                    static target = "target";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __SendObjectAction_Uri = "dm:///uml.types.internal.datenmeister/#SendObjectAction";
                export class _SendSignalAction
                {
                    static signal = "signal";
                    static target = "target";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __SendSignalAction_Uri = "dm:///uml.types.internal.datenmeister/#SendSignalAction";
                export class _SequenceNode
                {
                    static executableNode = "executableNode";
                    static activity = "activity";
                    static edge = "edge";
                    static mustIsolate = "mustIsolate";
                    static node = "node";
                    static structuredNodeInput = "structuredNodeInput";
                    static structuredNodeOutput = "structuredNodeOutput";
                    static variable = "variable";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __SequenceNode_Uri = "dm:///uml.types.internal.datenmeister/#SequenceNode";
                export class _StartClassifierBehaviorAction
                {
                    static object = "object";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __StartClassifierBehaviorAction_Uri = "dm:///uml.types.internal.datenmeister/#StartClassifierBehaviorAction";
                export class _StartObjectBehaviorAction
                {
                    static object = "object";
                    static isSynchronous = "isSynchronous";
                    static result = "result";
                    static argument = "argument";
                    static onPort = "onPort";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __StartObjectBehaviorAction_Uri = "dm:///uml.types.internal.datenmeister/#StartObjectBehaviorAction";
                export class _StructuralFeatureAction
                {
                    static object = "object";
                    static structuralFeature = "structuralFeature";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __StructuralFeatureAction_Uri = "dm:///uml.types.internal.datenmeister/#StructuralFeatureAction";
                export class _StructuredActivityNode
                {
                    static activity = "activity";
                    static edge = "edge";
                    static mustIsolate = "mustIsolate";
                    static node = "node";
                    static structuredNodeInput = "structuredNodeInput";
                    static structuredNodeOutput = "structuredNodeOutput";
                    static variable = "variable";
                    static elementImport = "elementImport";
                    static importedMember = "importedMember";
                    static member = "member";
                    static ownedMember = "ownedMember";
                    static ownedRule = "ownedRule";
                    static packageImport = "packageImport";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static containedEdge = "containedEdge";
                    static containedNode = "containedNode";
                    static inActivity = "inActivity";
                    static subgroup = "subgroup";
                    static superGroup = "superGroup";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                }

                export const __StructuredActivityNode_Uri = "dm:///uml.types.internal.datenmeister/#StructuredActivityNode";
                export class _TestIdentityAction
                {
                    static first = "first";
                    static result = "result";
                    static second = "second";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __TestIdentityAction_Uri = "dm:///uml.types.internal.datenmeister/#TestIdentityAction";
                export class _UnmarshallAction
                {
                    static object = "object";
                    static result = "result";
                    static unmarshallType = "unmarshallType";
                    static context = "context";
                    static input = "input";
                    static isLocallyReentrant = "isLocallyReentrant";
                    static localPostcondition = "localPostcondition";
                    static localPrecondition = "localPrecondition";
                    static output = "output";
                    static handler = "handler";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                }

                export const __UnmarshallAction_Uri = "dm:///uml.types.internal.datenmeister/#UnmarshallAction";
                export class _ValuePin
                {
                    static value = "value";
                    static isControl = "isControl";
                    static inState = "inState";
                    static isControlType = "isControlType";
                    static ordering = "ordering";
                    static selection = "selection";
                    static upperBound = "upperBound";
                    static type = "type";
                    static clientDependency = "clientDependency";
                    static _name_ = "name";
                    static nameExpression = "nameExpression";
                    static namespace = "namespace";
                    static qualifiedName = "qualifiedName";
                    static visibility = "visibility";
                    static ownedComment = "ownedComment";
                    static ownedElement = "ownedElement";
                    static owner = "owner";
                    static activity = "activity";
                    static inGroup = "inGroup";
                    static inInterruptibleRegion = "inInterruptibleRegion";
                    static inPartition = "inPartition";
                    static inStructuredNode = "inStructuredNode";
                    static incoming = "incoming";
                    static outgoing = "outgoing";
                    static redefinedNode = "redefinedNode";
                    static isLeaf = "isLeaf";
                    static redefinedElement = "redefinedElement";
                    static redefinitionContext = "redefinitionContext";
                    static isOrdered = "isOrdered";
                    static isUnique = "isUnique";
                    static lower = "lower";
                    static lowerValue = "lowerValue";
                    static upper = "upper";
                    static upperValue = "upperValue";
                }

                export const __ValuePin_Uri = "dm:///uml.types.internal.datenmeister/#ValuePin";
        }

}

