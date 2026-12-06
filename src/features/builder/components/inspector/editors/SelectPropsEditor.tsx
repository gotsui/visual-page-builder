"use client";

import { useState } from "react";
import { SelectNode, SelectProps } from "../../../domain/schema";
import { CheckboxField, TextareaField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type SelectPropsEditorProps = {
    node: SelectNode;
    onCommitProps: (props: SelectProps) => void;
};

const SelectPropsEditor = ({ node, onCommitProps }: SelectPropsEditorProps) => {
    const { draft, setDraft, setField, commit } = useLocalDraft(node.props, onCommitProps);
    const [optionsText, setOptionsText] = useState(node.props.options.join("\n"));

    const commitField = <K extends keyof SelectProps>(key: K, value: SelectProps[K]) => {
        const next = { ...draft, [key]: value };
        setDraft(next);
        onCommitProps(next);
    };

    const updateOptionsText = (value: string) => {
        setOptionsText(value);
        setField(
            "options",
            value.split(/\r?\n/).filter((option) => option.trim().length > 0),
        );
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
                onChange={updateOptionsText}
                onBlur={commit}
            />
            <CheckboxField
                label="無効化 (disabled)"
                checked={draft.disabled}
                onChange={(disabled) => commitField("disabled", disabled)}
            />
        </>
    );
};

export default SelectPropsEditor;
