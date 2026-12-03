"use client";

import {
    ButtonNode,
    ButtonProps,
    ButtonVariant,
    buttonVariants,
} from "../../../domain/schema";
import { SelectField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type ButtonPropsEditorProps = {
    node: ButtonNode;
    onCommitProps: (props: ButtonProps) => void;
};

const ButtonPropsEditor = ({ node, onCommitProps }: ButtonPropsEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    return (
        <>
            <TextField
                label="ラベル"
                value={draft.label}
                onChange={(value) => setField("label", value)}
                onBlur={commit}
            />
            <SelectField<ButtonVariant>
                label="バリアント"
                value={draft.variant}
                options={buttonVariants}
                onChange={(value) => setField("variant", value)}
                onBlur={commit}
            />
        </>
    );
};

export default ButtonPropsEditor;
