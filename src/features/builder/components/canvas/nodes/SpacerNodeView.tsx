"use client";

import { CSSProperties } from "react";
import { SpacerNode } from "../../../domain/schema";

type SpacerNodeViewProps = {
    node: SpacerNode;
    style: CSSProperties;
    isEdit: boolean;
};

const SpacerNodeView = ({ node, style, isEdit }: SpacerNodeViewProps) => {
    return (
        <div
            aria-hidden="true"
            style={{
                ...style,
                height: node.props.size,
                width: "100%",
                minWidth: isEdit ? style.minWidth ?? 48 : style.minWidth,
            }}
        />
    );
};

export default SpacerNodeView;
