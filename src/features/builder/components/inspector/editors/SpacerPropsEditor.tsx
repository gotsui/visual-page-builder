"use client";

import { SpacerNode, SpacerProps } from "../../../domain/schema";
import { NumberField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type SpacerPropsEditorProps = {
    node: SpacerNode;
    onCommitProps: (props: SpacerProps) => void;
};

const SpacerPropsEditor = ({ node, onCommitProps }: SpacerPropsEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    return (
        <NumberField
            label="サイズ (px)"
            value={draft.size}
            min={0}
            onChange={(value) => setField("size", value)}
            onBlur={commit}
        />
    );
};

export default SpacerPropsEditor;
