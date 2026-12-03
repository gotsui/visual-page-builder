"use client";

import { useDraggable } from "@dnd-kit/core";
import { DragData } from "../../dnd/drag-data";
import { AnyComponentDefinition } from "../../domain/registry";
import { NodeType } from "../../domain/schema";

type PaletteItemProps = {
    item: AnyComponentDefinition;
    rootId: string;
    onAdd: (parentId: string, nodeType: NodeType) => void;
};

const PaletteItem = ({
    item,
    rootId,
    onAdd,
}: PaletteItemProps) => {
    const dragId = `palette:${item.type}`;

    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: dragId,
        data: {
            source: "palette",
            nodeType: item.type,
        } satisfies DragData,
    });

    return (
        <li>
            <button
                ref={setNodeRef}
                type="button"
                className={[
                    "flex w-full flex-col items-start rounded-md border border-slate-200",
                    "bg-white px-3 py-2 text-left text-sm text-slate-700 shadow-sm transition",
                    "hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100",
                    isDragging ? "opacity-40" : "",
                ].join(" ")}
                title={item.description ?? item.label}
                onClick={() => onAdd(rootId, item.type)}
                {...listeners}
                {...attributes}
            >
                <span className="font-medium">{item.label}</span>
                {item.description ? (
                    <span className="mt-0.5 text-xs text-slate-400">
                        {item.description}
                    </span>
                ) : null}
            </button>
        </li>
    );
};

export default PaletteItem;
