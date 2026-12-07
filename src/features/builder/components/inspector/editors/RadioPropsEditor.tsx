"use client";

import { useState } from "react";
import { RadioNode, RadioProps } from "../../../domain/schema";
import { CheckboxField, SelectField, TextareaField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type RadioPropsEditorProps = {
    node: RadioNode;
    onCommitProps: (props: RadioProps) => void;
};

const RadioPropsEditor = ({ node, onCommitProps }: RadioPropsEditorProps) => {
    const { draft, setDraft, setField, commit } = useLocalDraft(node.props, onCommitProps);
    const [optionsText, setOptionsText] = useState(node.props.options.join("\n"));

    const commitField = <K extends keyof RadioProps>(key: K, value: RadioProps[K]) => {
        const next = { ...draft, [key]: value };
        setDraft(next);
        onCommitProps(next);
    };

    const updateOptions = (value: string) => {
        setOptionsText(value);
        const options = value.split(/\r?\n/).filter((option) => option.trim().length > 0);
        const selected = options.includes(draft.selected)
            ? draft.selected
            : options[0] ?? "";
        const next = { ...draft, options, selected };
        setDraft(next);
        onCommitProps(next);
    };

    return (
        <>
            <TextField
                label="ラベル"
                value={draft.label}
                onChange={(value) => setField("label", value)}
                onBlur={commit}
            />
            <TextareaField
                label="選択肢（1行に1つ）"
                value={optionsText}
                onChange={updateOptions}
                onBlur={() => onCommitProps(draft)}
            />
            <SelectField
                label="初期選択"
                value={draft.selected}
                options={draft.options}
                onChange={(selected) => commitField("selected", selected)}
                onBlur={() => onCommitProps(draft)}
            />
            <CheckboxField
                label="無効化 (disabled)"
                checked={draft.disabled}
                onChange={(disabled) => commitField("disabled", disabled)}
            />
        </>
    );
};

export default RadioPropsEditor;
