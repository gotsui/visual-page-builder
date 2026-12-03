"use client";

import { CheckboxNode, CheckboxProps } from "../../../domain/schema";
import { CheckboxField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type CheckboxPropsEditorProps = {
    node: CheckboxNode;
    onCommitProps: (props: CheckboxProps) => void;
};

const CheckboxPropsEditor = ({ node, onCommitProps }: CheckboxPropsEditorProps) => {
    const { draft, setDraft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    const commitField = <K extends keyof CheckboxProps>(key: K, value: CheckboxProps[K]) => {
        const next = { ...draft, [key]: value };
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
            <CheckboxField
                label="初期状態でチェック済み"
                checked={draft.checked}
                onChange={(checked) => commitField("checked", checked)}
            />
            <CheckboxField
                label="無効化 (disabled)"
                checked={draft.disabled}
                onChange={(disabled) => commitField("disabled", disabled)}
            />
        </>
    );
};

export default CheckboxPropsEditor;
