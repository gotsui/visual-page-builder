"use client";

import { CSSProperties, MouseEvent } from "react";
import { RadioNode } from "../../../domain/schema";
import FormControlFrame from "./FormControlFrame";

type RadioNodeViewProps = {
    node: RadioNode;
    style: CSSProperties;
    isEdit: boolean;
};

const noop = () => {};

const RadioNodeView = ({ node, style, isEdit }: RadioNodeViewProps) => {
    const { label, options, selected, disabled } = node.props;

    return (
        <FormControlFrame
            label={label}
            placement="top"
            style={style}
        >
            <div className="flex flex-col gap-1">
                {options.map((option, index) => (
                    <label key={`${option}-${index}`} className="inline-flex items-center gap-2 text-sm">
                        <input
                            key={`${option}-${index}-${selected}`}
                            type="radio"
                            name={`radio-${node.id}`}
                            value={option}
                            {...(isEdit
                                ? {
                                    checked: selected === option || (selected.length === 0 && index === 0),
                                    onChange: noop,
                                    onClick: (e: MouseEvent<HTMLInputElement>) => e.preventDefault(),
                                    onMouseDown: (e: MouseEvent<HTMLInputElement>) => e.preventDefault(),
                                }
                                : {
                                    defaultChecked: selected === option || (selected.length === 0 && index === 0),
                                })}
                            disabled={disabled}
                            className="h-4 w-4 border-slate-300 text-blue-600"
                        />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
        </FormControlFrame>
    );
};

export default RadioNodeView;
