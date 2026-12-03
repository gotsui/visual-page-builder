"use client";

import {
    InputNode,
    InputProps,
    InputType,
    inputTypes,
} from "../../../domain/schema";
import { SelectField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type InputPropsEditorProps = {
    node: InputNode;
    onCommitProps: (props: InputProps) => void;
};

const InputPropsEditor = ({ node, onCommitProps }: InputPropsEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    return (
        <>
            <TextField
                label="ラベル"
                value={draft.label}
                onChange={(value) => setField("label", value)}
                onBlur={commit}
            />
            <TextField
                label="プレースホルダー"
                value={draft.placeholder}
                onChange={(value) => setField("placeholder", value)}
                onBlur={commit}
            />
            <SelectField<InputType>
                label="入力タイプ"
                value={draft.inputType}
                options={inputTypes}
                onChange={(value) => setField("inputType", value)}
                onBlur={commit}
            />
        </>
    );
};

export default InputPropsEditor;
