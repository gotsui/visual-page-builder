"use client";

import { CSSProperties, MouseEvent } from "react";
import { BuilderNode, isChildrenNode, isContainerNode } from "../../domain/schema";
import { useDocumentStore } from "../../store/document-context";
import {
    layoutToCssObject,
    resolveStyle,
    styleValueToCssObject,
} from "../../style/css";
import { renderNodeView } from "../node-ui-registry";
import ContainerChildren from "./ContainerChildren";

type NodeRendererProps = {
    node: BuilderNode;
    isRoot?: boolean;
    isGridItem?: boolean;
};

const NodeRenderer = ({
    node,
    isRoot = false,
    isGridItem = false,
}: NodeRendererProps) => {
    const { state, selectNode, dispatch } = useDocumentStore();
    const { selectedNodeId, hoveredNodeId, previewMode, previewBreakpoint } = state.ui;

    const isEdit = previewMode === "edit";
    const isSelected = isEdit && selectedNodeId === node.id;
    const isHovered = isEdit && hoveredNodeId === node.id && !isSelected;

    const resolved = resolveStyle(node.style, previewBreakpoint);
    const baseCss = styleValueToCssObject(resolved);
    const layoutCss = isContainerNode(node) ? layoutToCssObject(node.layout) : undefined;
    const fullWidthCss: CSSProperties =
        isChildrenNode(node)
            ? node.props.fullWidth && baseCss.width === undefined
                ? { width: "100%" }
                : {}
            : {};

    const mergedStyle: CSSProperties = {
        ...baseCss,
        ...layoutCss,
        ...fullWidthCss,
        ...(isRoot && state.document.pageLayout.heightMode === "screen"
            ? { height: "100%" }
            : {}),
        ...(isGridItem
            ? {
                width: baseCss.width ?? "100%",
                minWidth: 0,
                maxWidth: "100%",
                boxSizing: "border-box",
            }
            : {}),
    };

    const handleClick = (e: MouseEvent) => {
        if (!isEdit) {
            return;
        }

        e.stopPropagation();
        selectNode(node.id);
    };

    const handleMouseEnter = (e: MouseEvent) => {
        if (!isEdit) {
            return;
        }

        e.stopPropagation();
        dispatch({ type: "SET_HOVERED_NODE", nodeId: node.id });
    };

    const handleMouseLeave = (e: MouseEvent) => {
        if (!isEdit) {
            return;
        }

        e.stopPropagation();
        dispatch({ type: "SET_HOVERED_NODE", nodeId: null });
    };

    const outlineClass = isSelected
        ? "outline outline-2 outline-blue-500 outline-offset-1"
        : isHovered
            ? "outline outline-1 outline-blue-300 outline-offset-1"
            : "outline outline-1 outline-dashed outline-slate-200 outline-offset-0";

    const childNodes = isChildrenNode(node)
        ? <ContainerChildren node={node} isEdit={isEdit} />
        : undefined;

    const content = renderNodeView(node, mergedStyle, isEdit, childNodes);

    if (!isEdit) {
        return content;
    }

    return (
        <div
            data-node-id={node.id}
            data-root={isRoot ? "true" : undefined}
            className={`relative ${outlineClass}`}
            style={isGridItem
                ? { width: "100%", height: baseCss.height, minWidth: 0, minHeight: 0, maxWidth: "100%", boxSizing: "border-box" }
                : {
                    ...(isRoot && state.document.pageLayout.heightMode === "screen"
                        ? { height: "100%" }
                        : {}),
                    ...(isChildrenNode(node) && node.props.fullWidth ? { width: "100%" } : {}),
                    ...(baseCss.flex ? { flex: baseCss.flex, minWidth: 0, minHeight: 0 } : {}),
                    ...(baseCss.width === "100%" ? { width: "100%" } : {}),
                    ...(baseCss.height === "100%" ? { height: "100%" } : {}),
                }}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {content}
        </div>
    );
};

export default NodeRenderer;
