"use client";

import { CSSProperties } from "react";
import { ButtonNode, ButtonVariant } from "../../../domain/schema";

const buttonVariantClassMap: Record<ButtonVariant, string> = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300",
    outline: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
};

type ButtonNodeViewProps = {
    node: ButtonNode;
    style: CSSProperties;
};

const ButtonNodeView = ({ node, style }: ButtonNodeViewProps) => {
    const { label, variant } = node.props;

    return (
        <button
            type="button"
            style={style}
            className={`rounded px-3 py-1.5 text-sm ${buttonVariantClassMap[variant]}`}
            onClick={(e) => e.preventDefault()}
        >
            {label}
        </button>
    );
};

export default ButtonNodeView;
