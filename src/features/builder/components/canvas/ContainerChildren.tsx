"use client";

import {
    horizontalListSortingStrategy,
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
    const isRow = node.layout.direction === "row";
    const strategy = isRow ? horizontalListSortingStrategy : verticalListSortingStrategy;

    if (!isEdit) {
        return (
            <>
                {node.children.map((child) => (
                    <NodeRenderer key={child.id} node={child} />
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
                    fullWidth={
                        (child.type === "container" || child.type === "accordion") &&
                        child.props.fullWidth
                    }
                >
                    <NodeRenderer node={child} />
                </SortableNode>
            ))}
        </SortableContext>
    );
};

export default ContainerChildren;
