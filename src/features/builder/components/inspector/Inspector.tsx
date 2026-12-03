"use client";

import { useCallback } from "react";
import { getComponentDefinition } from "../../domain/registry";
import { isContainerNode, LayoutConfig, NodePropsUpdate } from "../../domain/schema";
import { findNode } from "../../domain/tree-operations";
import { useDocumentStore, useSelectedNode } from "../../store/document-context";
import { renderNodeEditor } from "../node-ui-registry";
import LayoutEditor from "./LayoutEditor";

const Inspector = () => {
    const { state, dispatch, removeSelectedNode } = useDocumentStore();
    const selectedNode = useSelectedNode();
    const rootId = state.document.root.id;

    const commitProps = useCallback((nodeId: string, update: NodePropsUpdate) => {
        dispatch({ type: "REPLACE_NODE_PROPS", nodeId, update });
    }, [dispatch]);

    const commitLayout = useCallback((nodeId: string, layout: LayoutConfig) => {
        dispatch({ type: "UPDATE_CONTAINER_LAYOUT", nodeId, layout });
    }, [dispatch]);

    if (!selectedNode) {
        return (
            <aside className="flex h-full w-72 shrink-0 flex-col border-l border-slate-200 bg-slate-50">
                <div className="border-b border-slate-200 px-3 py-2">
                    <h2 className="text-sm font-semibold text-slate-700">インスペクタ</h2>
                </div>
                <div className="p-4 text-sm text-slate-500">
                    要素を選択してください
                </div>
            </aside>
        );
    }

    const liveNode = findNode(state.document.root, selectedNode.id) ?? selectedNode;
    const definition = getComponentDefinition(liveNode.type);
    const isRoot = liveNode.id === rootId;

    return (
        <aside className="flex h-full w-72 shrink-0 flex-col border-l border-slate-200 bg-slate-50">
            <div className="border-b border-slate-200 px-3 py-2">
                <h2 className="text-sm font-semibold text-slate-700">インスペクタ</h2>
                <p className="mt-0.5 text-xs text-slate-500">{definition.label}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
                <section className="mb-2">
                    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        内容
                    </h3>
                    {renderNodeEditor(liveNode, (update) => commitProps(liveNode.id, update))}
                </section>
                {isContainerNode(liveNode) ? (
                    <LayoutEditor
                        key={liveNode.id}
                        layout={liveNode.layout}
                        onCommitLayout={(layout) => commitLayout(liveNode.id, layout)}
                    />
                ) : null}
                {!isRoot ? (
                    <div className="mt-4 border-t border-slate-200 pt-3">
                        <button
                            type="button"
                            className="w-full rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
                            onClick={removeSelectedNode}
                        >
                            削除
                        </button>
                    </div>
                ) : (
                    <p className="mt-4 text-xs text-slate-400">ルートは削除できません</p>
                )}
            </div>
        </aside>
    );
};

export default Inspector;
