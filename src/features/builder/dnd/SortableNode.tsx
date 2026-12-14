"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CSSProperties, ReactNode } from "react";
import { DragData } from "./drag-data";

type SortableNodeProps = {
    id: string;
    disabled?: boolean;
    fullWidth?: boolean;
    gridItem?: boolean;
    children: ReactNode;
};

const SortableNode = ({
    id,
    disabled = false,
    fullWidth = false,
    gridItem = false,
    children,
}: SortableNodeProps) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id,
        disabled,
        data: {
            source: "canvas",
            nodeId: id,
        } satisfies DragData,
    });

    const style: CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
        position: "relative",
        ...(gridItem
            ? { width: "100%", minWidth: 0, maxWidth: "100%", boxSizing: "border-box" as const }
            : {}),
        ...(fullWidth ? { width: "100%" } : {}),
    };

    if (disabled) {
        return <div ref={setNodeRef}>{children}</div>;
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="touch-none"
            {...attributes}
            {...listeners}
        >
            {children}
        </div>
    );
};

export default SortableNode;
