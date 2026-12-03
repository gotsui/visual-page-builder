import { createEmptyPageDocument } from "../domain/factory";
import { createNodeFromRegistry } from "../domain/registry";
import {
    assertNever,
    BuilderNode,
    ContainerNode,
    PageDocument,
    PageLayout,
    UiState,
    UiStateSchema,
} from "../domain/schema";
import {
    addNode,
    moveNode,
    removeNode,
    replaceNodeProps,
    updateContainerLayout,
    updateNodeStyle,
} from "../domain/tree-operations";
import { DocumentAction } from "./actions";

export type DocumentState = {
    document: PageDocument;
    past: PageDocument[];
    future: PageDocument[];
    ui: UiState;
};

const MAX_HISTORY = 50;

export const createInitialUi = (): UiState => {
    return UiStateSchema.parse({});
};

export const createInitialState = (
    document?: PageDocument,
): DocumentState => {
    return {
        document: document ?? createEmptyPageDocument(),
        past: [],
        future: [],
        ui: createInitialUi(),
    };
};

const pushHistory = (
    state: DocumentState,
    nextDocument: PageDocument,
): DocumentState => {
    if (nextDocument === state.document) {
        return state;
    }

    const past = [...state.past, state.document].slice(-MAX_HISTORY);

    return {
        ...state,
        document: {
            ...nextDocument,
            updatedAt: new Date().toISOString(),
        },
        past,
        future: [],
    };
};

const applyRootChange = (
    state: DocumentState,
    nextRoot: ContainerNode,
): DocumentState => {
    if (nextRoot === state.document.root) {
        return state;
    }

    return pushHistory(state, {
        ...state.document,
        root: nextRoot,
    });
};

const insertNodeIntoDocument = (
    state: DocumentState,
    parentId: string,
    node: BuilderNode,
    index?: number,
): DocumentState => {
    const nextRoot = addNode(state.document.root, parentId, node, index);
    const withDoc = applyRootChange(state, nextRoot);

    if (withDoc === state) {
        return state;
    }

    return {
        ...withDoc,
        ui: { ...withDoc.ui, selectedNodeId: node.id },
    };
};

export const documentReducer = (
    state: DocumentState,
    action: DocumentAction,
): DocumentState => {
    switch (action.type) {
        case "SELECT_NODE":
            return {
                ...state,
                ui: { ...state.ui, selectedNodeId: action.nodeId },
            };
        case "SET_HOVERED_NODE":
            return {
                ...state,
                ui: { ...state.ui, hoveredNodeId: action.nodeId },
            };
        case "SET_PREVIEW_MODE":
            return {
                ...state,
                ui: { ...state.ui, previewMode: action.mode },
            };
        case "SET_PREVIEW_BREAKPOINT":
            return {
                ...state,
                ui: { ...state.ui, previewBreakpoint: action.breakpoint },
            };
        case "SET_DRAGGING":
            return {
                ...state,
                ui: { ...state.ui, isDragging: action.isDragging },
            };
        case "ADD_NODE": {
            const node = createNodeFromRegistry(action.nodeType);
            return insertNodeIntoDocument(state, action.parentId, node, action.index);
        }
        case "ADD_NODE_INSTANCE":
            return insertNodeIntoDocument(state, action.parentId, action.node, action.index);
        case "REMOVE_NODE": {
            if (action.nodeId === state.document.root.id) {
                return state;
            }

            const nextRoot = removeNode(state.document.root, action.nodeId);
            const withDoc = applyRootChange(state, nextRoot);

            if (withDoc === state) {
                return state;
            }

            const selectedNodeId =
                state.ui.selectedNodeId === action.nodeId ? null : state.ui.selectedNodeId;

            return {
                ...withDoc,
                ui: { ...withDoc.ui, selectedNodeId },
            };
        }
        case "MOVE_NODE": {
            const nextRoot = moveNode(
                state.document.root,
                action.nodeId,
                action.toParentId,
                action.toIndex,
            );
            return applyRootChange(state, nextRoot);
        }
        case "REPLACE_NODE_PROPS": {
            const nextRoot = replaceNodeProps(
                state.document.root,
                action.nodeId,
                action.update,
            );
            return applyRootChange(state, nextRoot);
        }
        case "UPDATE_NODE_STYLE": {
            const nextRoot = updateNodeStyle(
                state.document.root,
                action.nodeId,
                action.style,
            );
            return applyRootChange(state, nextRoot);
        }
        case "UPDATE_CONTAINER_LAYOUT": {
            const nextRoot = updateContainerLayout(
                state.document.root,
                action.nodeId,
                action.layout,
            );
            return applyRootChange(state, nextRoot);
        }
        case "UPDATE_PAGE_NAME": {
            if (action.name === state.document.name) {
                return state;
            }

            return pushHistory(state, {
                ...state.document,
                name: action.name,
            });
        }
        case "UPDATE_PAGE_LAYOUT": {
            const nextLayout: PageLayout = {
                ...state.document.pageLayout,
                ...action.pageLayout,
            };

            return pushHistory(state, {
                ...state.document,
                pageLayout: nextLayout,
            });
        }
        case "LOAD_DOCUMENT":
            return {
                document: action.document,
                past: [],
                future: [],
                ui: {
                    ...createInitialUi(),
                    selectedNodeId: null,
                },
            };
        case "RESET_DOCUMENT":
            return createInitialState(createEmptyPageDocument(action.name));
        case "UNDO": {
            if (state.past.length === 0) {
                return state;
            }

            const previous = state.past[state.past.length - 1];

            return {
                ...state,
                document: previous,
                past: state.past.slice(0, -1),
                future: [state.document, ...state.future],
                ui: { ...state.ui, selectedNodeId: null },
            };
        }
        case "REDO": {
            if (state.future.length === 0) {
                return state;
            }

            const next = state.future[0];

            return {
                ...state,
                document: next,
                past: [...state.past, state.document],
                future: state.future.slice(1),
                ui: { ...state.ui, selectedNodeId: null },
            };
        }
        default:
            return assertNever(action);
    }
};
