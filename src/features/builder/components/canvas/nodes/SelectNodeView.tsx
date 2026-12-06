"use client";

import { ChangeEvent, CSSProperties } from "react";
import { SelectNode } from "../../../domain/schema";
import FormControlFrame from "./FormControlFrame";

type SelectNodeViewProps = {
    node: SelectNode;
    style: CSSProperties;
    isEdit: boolean;
};

const noop = (e: ChangeEvent<HTMLSelectElement>) => {
    e.currentTarget.value = e.currentTarget.options[0]?.value ?? "";
};

const SelectNodeView = ({ node, style, isEdit }: SelectNodeViewProps) => {
    const { label, options, disabled } = node.props;

    return (
        <FormControlFrame
            label={label}
            placement="top"
            style={label.length > 0 ? style : undefined}
        >
            <select
                defaultValue={options[0] ?? ""}
                disabled={disabled}
                style={label.length === 0 ? style : undefined}
                className="rounded border border-slate-300 bg-white px-2 py-1 text-sm"
                onChange={isEdit ? noop : undefined}
                onMouseDown={isEdit ? (e) => e.preventDefault() : undefined}
                onKeyDown={isEdit ? (e) => e.preventDefault() : undefined}
            >
                {options.map((option, index) => (
                    <option key={`${option}-${index}`} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </FormControlFrame>
    );
};

export default SelectNodeView;
