"use client";

import { BuilderNode, LayoutConfig, StyleValue } from "../../domain/schema";
import { SelectField, SelectOption } from "./fields";

type SizeEditorProps = {
    node: BuilderNode;
    parentLayout?: LayoutConfig;
    onCommitStyle: (style: BuilderNode["style"]) => void;
};

const sizeOptions: readonly SelectOption<"auto" | "100%">[] = [
    { value: "auto", label: "自動" },
    { value: "100%", label: "残りいっぱい (100%)" },
];

const SizeEditor = ({ node, parentLayout, onCommitStyle }: SizeEditorProps) => {
    const commitSize = (key: "width" | "height", value: "auto" | "100%") => {
        const base: Partial<StyleValue> = { ...node.style.base };

        if (value === "auto") {
            delete base[key];
        } else {
            base[key] = value;
        }

        const fillsMainAxis =
            parentLayout?.display === "flex" &&
            (
                (parentLayout.direction === "row" && base.width === "100%") ||
                (parentLayout.direction === "column" && base.height === "100%")
            );

        if (fillsMainAxis) {
            base.flex = "1 1 0%";
        } else {
            delete base.flex;
        }

        onCommitStyle({
            ...node.style,
            base,
        });
    };

    return (
        <section className="mb-4 border-t border-slate-200 pt-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                サイズ
            </h3>
            <SelectField<"auto" | "100%">
                label="横幅"
                value={node.style.base.width === "100%" ? "100%" : "auto"}
                options={sizeOptions}
                onChange={(value) => commitSize("width", value)}
                onBlur={() => undefined}
            />
            <SelectField<"auto" | "100%">
                label="高さ"
                value={node.style.base.height === "100%" ? "100%" : "auto"}
                options={sizeOptions}
                onChange={(value) => commitSize("height", value)}
                onBlur={() => undefined}
            />
        </section>
    );
};

export default SizeEditor;
