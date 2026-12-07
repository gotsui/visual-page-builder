"use client";

import { CSSProperties, MouseEvent, ReactNode } from "react";
import { layoutToCssObject } from "../../../style/css";
import { AccordionNode } from "../../../domain/schema";
import DroppableContainer from "../../../dnd/DroppableContainer";

type AccordionNodeViewProps = {
    node: AccordionNode;
    style: CSSProperties;
    isEdit: boolean;
    children?: ReactNode;
};

const AccordionNodeView = ({
    node,
    style,
    isEdit,
    children,
}: AccordionNodeViewProps) => {
    const handleSummaryClick = (event: MouseEvent<HTMLElement>) => {
        if (isEdit) {
            event.preventDefault();
        }
    };

    return (
        <details
            open={isEdit || node.props.defaultOpen}
            style={style}
            className="rounded border border-slate-300 bg-white"
        >
            <summary
                className="cursor-pointer px-3 py-2 text-sm font-medium text-slate-700"
                onClick={handleSummaryClick}
            >
                {node.props.title}
            </summary>
            <DroppableContainer
                nodeId={node.id}
                style={{
                    ...layoutToCssObject(node.layout),
                    minHeight: isEdit ? "40px" : undefined,
                    padding: "8px 12px 12px",
                }}
                disabled={!isEdit}
            >
                {children}
            </DroppableContainer>
        </details>
    );
};

export default AccordionNodeView;
