"use client";

import { CSSProperties, ReactNode } from "react";

type FormControlFrameProps = {
    label: string;
    placement?: "top" | "inline";
    style?: CSSProperties;
    children: ReactNode;
};

const FormControlFrame = ({
    label,
    placement = "top",
    style,
    children,
}: FormControlFrameProps) => {
    if (placement === "inline") {
        return (
            <label className="inline-flex items-center gap-2 text-sm" style={style}>
                {children}
                {label.length > 0 ? <span>{label}</span> : null}
            </label>
        );
    }

    return (
        <label className="flex flex-col gap-1 text-sm" style={style}>
            {label.length > 0 ? <span>{label}</span> : null}
            {children}
        </label>
    );
};

export default FormControlFrame;
