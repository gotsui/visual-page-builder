"use client";

import {
    horizontalListSortingStrategy,
    rectSortingStrategy,
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableNode from "../../dnd/SortableNode";
import { ChildrenNode } from "../../domain/schema";
import NodeRenderer from "./NodeRenderer";

type ContainerChildrenProps = {
    node: ChildrenNode;
    isEdit: boolean;
};

const ContainerChildren = ({
    node,
    isEdit,
}: ContainerChildrenProps) => {
    const childIds = node.children.map((child) => child.id);
    const strategy = node.layout.display === "grid"
        ? rectSortingStrategy
        : node.layout.direction === "row"
            ? horizontalListSortingStrategy
            : verticalListSortingStrategy;

    if (!isEdit) {
        return (
            <>
                {node.children.map((child) => (
                    <NodeRenderer
                        key={child.id}
                        node={child}
                        isGridItem={node.layout.display === "grid"}
                    />
                ))}
            </>
        );
    }

    if (node.children.length === 0) {
        return (
            <div className="pointer-events-none select-none py-6 text-center text-xs text-slate-300">
                ここにドロップ
            </div>
        );
    }

    return (
        <SortableContext items={childIds} strategy={strategy}>
            {node.children.map((child) => (
                <SortableNode
                    key={child.id}
                    id={child.id}
                    gridItem={node.layout.display === "grid"}
                    fullWidth={
                        (child.type === "container" || child.type === "accordion") &&
                        child.props.fullWidth
                    }
                >
                    <NodeRenderer
                        node={child}
                        isGridItem={node.layout.display === "grid"}
                    />
                </SortableNode>
            ))}
        </SortableContext>
    );
};

export default ContainerChildren;
