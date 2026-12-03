import { ContainerNode, isContainerNode } from "../domain/schema";
import { findNode, findParent } from "../domain/tree-operations";
import { parseContainerDropId } from "./drag-data";

export type DropTarget = {
    parentId: string;
    index: number;
};

export const resolveDropTarget = (
    root: ContainerNode,
    overId: string,
): DropTarget | null => {
    const dropContainerId = parseContainerDropId(overId);

    if (dropContainerId !== null) {
        const container = findNode(root, dropContainerId);

        if (!container || !isContainerNode(container)) {
            return null;
        }

        return {
            parentId: container.id,
            index: container.children.length,
        };
    }

    const overNode = findNode(root, overId);

    if (!overNode) {
        return null;
    }

    const parent = findParent(root, overId);

    if (!parent) {
        if (overNode.id === root.id) {
            return {
                parentId: root.id,
                index: root.children.length,
            };
        }

        return null;
    }

    const index = parent.children.findIndex((child) => child.id === overId);

    if (index < 0) {
        return null;
    }

    return {
        parentId: parent.id,
        index,
    };
};
