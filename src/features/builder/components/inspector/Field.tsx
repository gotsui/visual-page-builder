"use client";

import { ReactNode } from "react";

type FieldProps = {
    label: string;
    children: ReactNode;
};

export const inputClassName = [
    "w-full rounded border border-slate-300 bg-white px-2 py-1.5",
    "text-sm text-slate-800 outline-none",
    "focus:border-blue-400 focus:ring-1 focus:ring-blue-400",
].join(" ");

const Field = ({
    label,
    children,
}: FieldProps) => {
    return (
        <label className="mb-3 block">
            <span className="mb-1 block text-xs font-medium text-slate-500">
                {label}
            </span>
            {children}
        </label>
    );
};

export default Field;
