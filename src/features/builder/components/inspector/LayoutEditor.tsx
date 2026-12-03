"use client";

import {
    Align,
    alignOptions,
    Justify,
    justifyOptions,
    LayoutConfig,
    LayoutDirection,
} from "../../domain/schema";
import { NumberField, SelectField, SelectOption } from "./fields";
import { useLocalDraft } from "./useLocalDraft";

const directionOptions: readonly SelectOption<LayoutDirection>[] = [
    { value: "column", label: "縦 (column)" },
    { value: "row", label: "横 (row)" },
];

const wrapOptions: readonly SelectOption<"true" | "false">[] = [
    { value: "false", label: "しない" },
    { value: "true", label: "する" },
];

type LayoutEditorProps = {
    layout: LayoutConfig;
    onCommitLayout: (layout: LayoutConfig) => void;
};

const LayoutEditor = ({ layout, onCommitLayout }: LayoutEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(layout, onCommitLayout);

    return (
        <section className="mb-4 border-t border-slate-200 pt-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                レイアウト
            </h3>
            <SelectField<LayoutDirection>
                label="方向"
                value={draft.direction}
                options={directionOptions}
                onChange={(value) => setField("direction", value)}
                onBlur={commit}
            />
            <SelectField<Justify>
                label="主軸の寄せ"
                value={draft.justify}
                options={justifyOptions}
                onChange={(value) => setField("justify", value)}
                onBlur={commit}
            />
            <SelectField<Align>
                label="交差軸の寄せ"
                value={draft.align}
                options={alignOptions}
                onChange={(value) => setField("align", value)}
                onBlur={commit}
            />
            <NumberField
                label="ギャップ"
                value={draft.gap}
                min={0}
                onChange={(value) => setField("gap", value)}
                onBlur={commit}
            />
            <SelectField<"true" | "false">
                label="折り返し"
                value={draft.wrap ? "true" : "false"}
                options={wrapOptions}
                onChange={(value) => setField("wrap", value === "true")}
                onBlur={commit}
            />
        </section>
    );
};

export default LayoutEditor;
