"use client";

import { CSSProperties } from "react";
import { InputNode } from "../../../domain/schema";
import FormControlFrame from "./FormControlFrame";

type InputNodeViewProps = {
    node: InputNode;
    style: CSSProperties;
    isEdit: boolean;
};

const InputNodeView = ({ node, style, isEdit }: InputNodeViewProps) => {
    const { label, placeholder, inputType } = node.props;

    return (
        <FormControlFrame label={label} placement="top" style={label.length > 0 ? style : undefined}>
            <input
                type={inputType}
                placeholder={placeholder}
                style={label.length === 0 ? style : undefined}
                className="rounded border border-slate-300 px-2 py-1 text-sm"
                readOnly={isEdit}
                onMouseDown={isEdit ? (e) => e.preventDefault() : undefined}
            />
        </FormControlFrame>
    );
};

export default InputNodeView;
