"use client";

import {
    createContext,
    type Dispatch,
    type ReactNode,
    useCallback,
    useContext,
    useMemo,
    useReducer,
} from "react";
import { BuilderNode, NodeType, PageDocument, UiState } from "../domain/schema";
import { findNode } from "../domain/tree-operations";
import { DocumentAction } from "./actions";
import { createInitialState, documentReducer, DocumentState } from "./reducer";

type DocumentContextValue = {
    state: DocumentState;
    dispatch: Dispatch<DocumentAction>;
    selectNode: (nodeId: string | null) => void;
    addNodeType: (parentId: string, nodeType: NodeType, index?: number) => void;
    removeSelectedNode: () => void;
    undo: () => void;
    redo: () => void;
    canUndo: boolean;
    canRedo: boolean;
};

const DocumentContext = createContext<DocumentContextValue | null>(null);

type DocumentProviderProps = {
    children: ReactNode;
    initialDocument?: PageDocument;
};

export const DocumentProvider = ({
    children,
    initialDocument,
}: DocumentProviderProps) => {
    const [state, dispatch] = useReducer(
        documentReducer,
        initialDocument,
        createInitialState,
    );

    const selectNode = useCallback((nodeId: string | null) => {
        dispatch({ type: "SELECT_NODE", nodeId });
    }, []);

    const addNodeType = useCallback((parentId: string, nodeType: NodeType, index?: number) => {
        dispatch({ type: "ADD_NODE", parentId, nodeType, index });
    }, []);

    const removeSelectedNode = useCallback(() => {
        if (state.ui.selectedNodeId) {
            dispatch({ type: "REMOVE_NODE", nodeId: state.ui.selectedNodeId });
        }
    }, [state.ui.selectedNodeId]);

    const undo = useCallback(() => {
        dispatch({ type: "UNDO" });
    }, []);

    const redo = useCallback(() => {
        dispatch({ type: "REDO" });
    }, []);

    const value = useMemo<DocumentContextValue>(
        () => ({
            state,
            dispatch,
            selectNode,
            addNodeType,
            removeSelectedNode,
            undo,
            redo,
            canUndo: state.past.length > 0,
            canRedo: state.future.length > 0,
        }),
        [state, selectNode, addNodeType, removeSelectedNode, undo, redo],
    );

    return (
        <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>
    );
};

export const useDocumentStore = (): DocumentContextValue => {
    const ctx = useContext(DocumentContext);

    if (!ctx) {
        throw new Error("useDocumentStore は DocumentProvider 内で使用してください");
    }

    return ctx;
};

export const useDocument = (): PageDocument => {
    return useDocumentStore().state.document;
};

export const useDocumentUi = (): UiState => {
    return useDocumentStore().state.ui;
};

export const useSelectedNode = (): BuilderNode | null => {
    const { state } = useDocumentStore();
    const id = state.ui.selectedNodeId;

    if (!id) {
        return null;
    }

    return findNode(state.document.root, id);
};
