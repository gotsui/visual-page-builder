"use client";

import { CSSProperties, ReactNode } from "react";
import DroppableContainer from "../../../dnd/DroppableContainer";
import { ContainerNode } from "../../../domain/schema";

type ContainerNodeViewProps = {
    node: ContainerNode;
    style: CSSProperties;
    isEdit: boolean;
    children?: ReactNode;
};

const ContainerNodeView = ({
    node,
    style,
    isEdit,
    children,
}: ContainerNodeViewProps) => {
    const containerStyle: CSSProperties = isEdit
        ? {
            ...style,
            minHeight: style.minHeight ?? "40px",
            minWidth: style.minWidth ?? "48px",
            paddingTop: style.paddingTop ?? style.padding ?? "8px",
            paddingRight: style.paddingRight ?? style.padding ?? "8px",
            paddingBottom: style.paddingBottom ?? style.padding ?? "8px",
            paddingLeft: style.paddingLeft ?? style.padding ?? "8px",
        }
        : style;

    return (
        <DroppableContainer
            nodeId={node.id}
            style={containerStyle}
            disabled={!isEdit}
        >
            {children}
        </DroppableContainer>
    );
};

export default ContainerNodeView;
