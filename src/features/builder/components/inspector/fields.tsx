"use client";

import Field, { inputClassName } from "./Field";

type TextFieldProps = {
    label: string;
    value: string;
    type?: "text" | "url";
    onChange: (value: string) => void;
    onBlur: () => void;
};

export const TextField = ({
    label,
    value,
    type = "text",
    onChange,
    onBlur,
}: TextFieldProps) => {
    return (
        <Field label={label}>
            <input
                type={type}
                className={inputClassName}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
            />
        </Field>
    );
};

type TextareaFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    onBlur: () => void;
};

export const TextareaField = ({
    label,
    value,
    onChange,
    onBlur,
}: TextareaFieldProps) => {
    return (
        <Field label={label}>
            <textarea
                className={`${inputClassName} min-h-20 resize-y`}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
            />
        </Field>
    );
};

type NumberFieldProps = {
    label: string;
    value: number;
    min?: number;
    max?: number;
    onChange: (value: number) => void;
    onBlur: () => void;
};

export const NumberField = ({
    label,
    value,
    min = 0,
    max,
    onChange,
    onBlur,
}: NumberFieldProps) => {
    return (
        <Field label={label}>
            <input
                type="number"
                min={min}
                max={max}
                className={inputClassName}
                value={value}
                onChange={(e) => {
                    const parsed = Number(e.target.value);
                    const bounded = Number.isFinite(parsed)
                        ? (max === undefined ? parsed : Math.min(max, parsed))
                        : min;
                    onChange(Math.max(min, bounded));
                }}
                onBlur={onBlur}
            />
        </Field>
    );
};

export type SelectOption<T extends string> = T | { value: T; label: string };

type SelectFieldProps<T extends string> = {
    label: string;
    value: T;
    options: readonly SelectOption<T>[];
    onChange: (value: T) => void;
    onBlur: () => void;
};

const normalizeOption = <T extends string>(
    option: SelectOption<T>,
): { value: T; label: string } => {
    return typeof option === "string"
        ? { value: option, label: option }
        : option;
};

export const SelectField = <T extends string>({
    label,
    value,
    options,
    onChange,
    onBlur,
}: SelectFieldProps<T>) => {
    const normalized = options.map(normalizeOption);

    return (
        <Field label={label}>
            <select
                className={inputClassName}
                value={value}
                onChange={(e) => {
                    const matched = normalized.find((opt) => opt.value === e.target.value);
                    if (matched) {
                        onChange(matched.value);
                    }
                }}
                onBlur={onBlur}
            >
                {normalized.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </Field>
    );
};

type CheckboxFieldProps = {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    onBlur?: () => void;
};

export const CheckboxField = ({
    label,
    checked,
    onChange,
    onBlur,
}: CheckboxFieldProps) => {
    return (
        <label className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-600">
            <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-400"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                onBlur={onBlur}
            />
            <span>{label}</span>
        </label>
    );
};
