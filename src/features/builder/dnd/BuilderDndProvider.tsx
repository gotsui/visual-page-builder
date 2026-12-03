"use client";

import {
    CollisionDetection,
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    PointerSensor,
    pointerWithin,
    rectIntersection,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import { ReactNode, useCallback, useId, useMemo, useState } from "react";
import { getComponentDefinition } from "../domain/registry";
import { assertNever } from "../domain/schema";
import { findNode } from "../domain/tree-operations";
import { useDocumentStore } from "../store/document-context";
import { DragData, parseDragData } from "./drag-data";
import { resolveDropTarget } from "./resolve-drop";

type BuilderDndProviderProps = {
    children: ReactNode;
};

const collisionDetection: CollisionDetection = (args) => {
    const pointerCollisions = pointerWithin(args);

    if (pointerCollisions.length > 0) {
        return pointerCollisions;
    }

    return rectIntersection(args);
};

const BuilderDndProvider = ({
    children,
}: BuilderDndProviderProps) => {
    const dndId = useId();
    const { state, dispatch } = useDocumentStore();
    const root = state.document.root;
    const isEdit = state.ui.previewMode === "edit";

    const [activeDrag, setActiveDrag] = useState<DragData | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 6 },
        }),
    );

    const overlayLabel = useMemo(() => {
        if (!activeDrag) {
            return null;
        }

        switch (activeDrag.source) {
            case "palette":
                return `追加: ${getComponentDefinition(activeDrag.nodeType).label}`;
            case "canvas": {
                const node = findNode(root, activeDrag.nodeId);
                return node ? getComponentDefinition(node.type).label : null;
            }
            default:
                return assertNever(activeDrag);
        }
    }, [activeDrag, root]);

    const handleDragStart = useCallback((event: DragStartEvent) => {
        if (!isEdit) {
            return;
        }

        const dragData = parseDragData(event.active.data.current);
        setActiveDrag(dragData);
        dispatch({ type: "SET_DRAGGING", isDragging: true });
    }, [dispatch, isEdit]);

    const handleDragEnd = useCallback((event: DragEndEvent) => {
        setActiveDrag(null);
        dispatch({ type: "SET_DRAGGING", isDragging: false });

        if (!isEdit) {
            return;
        }

        const { active, over } = event;
        const dragData = parseDragData(active.data.current);

        if (!dragData) {
            return;
        }

        if (!over) {
            if (dragData.source === "palette") {
                dispatch({
                    type: "ADD_NODE",
                    parentId: root.id,
                    nodeType: dragData.nodeType,
                });
            }

            return;
        }

        const target = resolveDropTarget(root, String(over.id));

        switch (dragData.source) {
            case "palette":
                dispatch({
                    type: "ADD_NODE",
                    parentId: target?.parentId ?? root.id,
                    nodeType: dragData.nodeType,
                    index: target?.index,
                });
                return;
            case "canvas": {
                const { nodeId } = dragData;

                if (nodeId === root.id || !target || nodeId === target.parentId) {
                    return;
                }

                dispatch({
                    type: "MOVE_NODE",
                    nodeId,
                    toParentId: target.parentId,
                    toIndex: target.index,
                });
                return;
            }
            default:
                return assertNever(dragData);
        }
    }, [dispatch, isEdit, root]);

    const handleDragCancel = useCallback(() => {
        setActiveDrag(null);
        dispatch({ type: "SET_DRAGGING", isDragging: false });
    }, [dispatch]);

    if (!isEdit) {
        return <>{children}</>;
    }

    return (
        <DndContext
            id={dndId}
            sensors={sensors}
            collisionDetection={collisionDetection}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
        >
            {children}
            <DragOverlay dropAnimation={null}>
                {overlayLabel ? (
                    <div className="rounded border border-blue-400 bg-white px-2 py-1 text-xs text-slate-700 shadow-md">
                        {overlayLabel}
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
};

export default BuilderDndProvider;
