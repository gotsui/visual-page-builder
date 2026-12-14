import {
    assertNever,
    ChildrenNode,
    BuilderNode,
    ContainerNode,
    isChildrenNode,
    isContainerNode,
    LayoutConfig,
    NodePropsUpdate,
    ResponsiveStyle,
} from "./schema";

type NodeUpdater = (node: BuilderNode) => BuilderNode;

const mapNode = (
    node: BuilderNode,
    id: string,
    updater: NodeUpdater,
): BuilderNode => {
    if (node.id === id) {
        return updater(node);
    }

    if (!isChildrenNode(node)) {
        return node;
    }

    let hasChanged = false;
    const nextChildren = node.children.map((child) => {
        const next = mapNode(child, id, updater);
        if (next !== child) {
            hasChanged = true;
        }
        return next;
    });

    return hasChanged ? { ...node, children: nextChildren } : node;
};

const mapTree = (
    root: ContainerNode,
    id: string,
    updater: NodeUpdater,
): ContainerNode => {
    const next = mapNode(root, id, updater);
    return isContainerNode(next) ? next : root;
};

const removeFromTree = (
    node: BuilderNode,
    id: string,
): BuilderNode | null => {
    if (node.id === id) {
        return null;
    }

    if (!isChildrenNode(node)) {
        return node;
    }

    const nextChildren = node.children
        .map((child) => removeFromTree(child, id))
        .filter((child): child is BuilderNode => child !== null);

    const hasChanged =
        nextChildren.length !== node.children.length ||
        nextChildren.some((child, index) => child !== node.children[index]);

    return hasChanged ? { ...node, children: nextChildren } : node;
};

const insertIntoTree = (
    root: ContainerNode,
    parentId: string,
    index: number,
    node: BuilderNode,
): ContainerNode => {
    return mapTree(root, parentId, (parent) => {
        if (!isChildrenNode(parent)) {
            return parent;
        }

        const clamped = Math.max(0, Math.min(index, parent.children.length));
        const children = [
            ...parent.children.slice(0, clamped),
            node,
            ...parent.children.slice(clamped),
        ];

        return { ...parent, children };
    });
};

const isDescendant = (
    root: BuilderNode,
    ancestorId: string,
    targetId: string,
): boolean => {
    if (ancestorId === targetId) {
        return false;
    }

    const ancestor = findNode(root, ancestorId);

    if (!ancestor || !isChildrenNode(ancestor)) {
        return false;
    }

    const stack: BuilderNode[] = [...ancestor.children];

    while (stack.length > 0) {
        const current = stack.pop();

        if (!current) {
            continue;
        }

        if (current.id === targetId) {
            return true;
        }

        if (isChildrenNode(current)) {
            stack.push(...current.children);
        }
    }

    return false;
};

export const findNode = (
    root: BuilderNode,
    id: string,
): BuilderNode | null => {
    if (root.id === id) {
        return root;
    }

    if (!isChildrenNode(root)) {
        return null;
    }

    for (const child of root.children) {
        const found = findNode(child, id);

        if (found) {
            return found;
        }
    }

    return null;
};

export const findParent = (
    root: BuilderNode,
    id: string,
): ChildrenNode | null => {
    if (!isChildrenNode(root)) {
        return null;
    }

    for (const child of root.children) {
        if (child.id === id) {
            return root;
        }

        const found = findParent(child, id);

        if (found) {
            return found;
        }
    }

    return null;
};

export const findIndexInParent = (
    root: BuilderNode,
    id: string,
): number => {
    const parent = findParent(root, id);

    if (!parent) {
        return -1;
    }

    return parent.children.findIndex((child) => child.id === id);
};

export const addNode = (
    root: ContainerNode,
    parentId: string,
    node: BuilderNode,
    index?: number,
): ContainerNode => {
    const parent = findNode(root, parentId);

    if (!parent || !isChildrenNode(parent)) {
        return root;
    }

    const at = index ?? parent.children.length;
    return insertIntoTree(root, parentId, at, node);
};

export const removeNode = (
    root: ContainerNode,
    id: string,
): ContainerNode => {
    if (root.id === id) {
        return root;
    }

    const next = removeFromTree(root, id);
    return next && isContainerNode(next) ? next : root;
};

export const moveNode = (
    root: ContainerNode,
    nodeId: string,
    toParentId: string,
    toIndex: number,
): ContainerNode => {
    if (root.id === nodeId || nodeId === toParentId) {
        return root;
    }

    if (isDescendant(root, nodeId, toParentId)) {
        return root;
    }

    const node = findNode(root, nodeId);
    const toParent = findNode(root, toParentId);

    if (!node || !toParent || !isChildrenNode(toParent)) {
        return root;
    }

    const fromParent = findParent(root, nodeId);
    const fromIndex = fromParent
        ? fromParent.children.findIndex((child) => child.id === nodeId)
        : -1;

    if (fromParent && fromParent.id === toParentId && fromIndex === toIndex) {
        return root;
    }

    const without = removeFromTree(root, nodeId);

    if (!without || !isContainerNode(without)) {
        return root;
    }

    const parentAfter = findNode(without, toParentId);
    const maxIndex =
        parentAfter && isChildrenNode(parentAfter) ? parentAfter.children.length : 0;
    const insertIndex = Math.max(0, Math.min(toIndex, maxIndex));

    return insertIntoTree(without, toParentId, insertIndex, node);
};

const applyPropsUpdate = (
    node: BuilderNode,
    update: NodePropsUpdate,
): BuilderNode => {
    switch (update.nodeType) {
        case "container":
            return node.type === "container" ? { ...node, props: update.props } : node;
        case "accordion":
            return node.type === "accordion" ? { ...node, props: update.props } : node;
        case "text":
            return node.type === "text" ? { ...node, props: update.props } : node;
        case "button":
            return node.type === "button" ? { ...node, props: update.props } : node;
        case "image":
            return node.type === "image" ? { ...node, props: update.props } : node;
        case "input":
            return node.type === "input" ? { ...node, props: update.props } : node;
        case "checkbox":
            return node.type === "checkbox" ? { ...node, props: update.props } : node;
        case "radio":
            return node.type === "radio" ? { ...node, props: update.props } : node;
        case "select":
            return node.type === "select" ? { ...node, props: update.props } : node;
        case "spacer":
            return node.type === "spacer" ? { ...node, props: update.props } : node;
        case "table":
            return node.type === "table" ? { ...node, props: update.props } : node;
        default:
            return assertNever(update);
    }
};

export const replaceNodeProps = (
    root: ContainerNode,
    id: string,
    update: NodePropsUpdate,
): ContainerNode => {
    return mapTree(root, id, (node) => applyPropsUpdate(node, update));
};

export const updateNodeStyle = (
    root: ContainerNode,
    id: string,
    style: ResponsiveStyle,
): ContainerNode => {
    return mapTree(root, id, (node) => ({
        ...node,
        style: {
            ...node.style,
            ...style,
            base: {
                ...node.style.base,
                ...style.base,
            },
        },
    }));
};

export const updateContainerLayout = (
    root: ContainerNode,
    id: string,
    layout: Partial<LayoutConfig>,
): ContainerNode => {
    return mapTree(root, id, (node) => {
        if (!isChildrenNode(node)) {
            return node;
        }

        return {
            ...node,
            layout: {
                ...node.layout,
                ...layout,
            },
        };
    });
};
