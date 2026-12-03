"use client";

import { CSSProperties } from "react";
import { CheckboxNode } from "../../../domain/schema";
import FormControlFrame from "./FormControlFrame";

type CheckboxNodeViewProps = {
    node: CheckboxNode;
    style: CSSProperties;
    isEdit: boolean;
};

const noop = () => {};

const CheckboxNodeView = ({ node, style, isEdit }: CheckboxNodeViewProps) => {
    const { label, checked, disabled } = node.props;
    const checkboxStyle = label.length === 0 ? style : undefined;

    return (
        <FormControlFrame
            label={label}
            placement="inline"
            style={label.length > 0 ? style : undefined}
        >
            {isEdit ? (
                <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={noop}
                    onClick={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                    style={checkboxStyle}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
            ) : (
                <input
                    key={String(checked)}
                    type="checkbox"
                    defaultChecked={checked}
                    disabled={disabled}
                    style={checkboxStyle}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                />
            )}
        </FormControlFrame>
    );
};

export default CheckboxNodeView;
