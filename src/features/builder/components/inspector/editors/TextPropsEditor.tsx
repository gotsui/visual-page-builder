"use client";

import { TextNode, TextProps, TextTag, textTags } from "../../../domain/schema";
import { SelectField, TextareaField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type TextPropsEditorProps = {
    node: TextNode;
    onCommitProps: (props: TextProps) => void;
};

const TextPropsEditor = ({ node, onCommitProps }: TextPropsEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    return (
        <>
            <TextareaField
                label="内容"
                value={draft.content}
                onChange={(value) => setField("content", value)}
                onBlur={commit}
            />
            <SelectField<TextTag>
                label="タグ"
                value={draft.tag}
                options={textTags}
                onChange={(value) => setField("tag", value)}
                onBlur={commit}
            />
        </>
    );
};

export default TextPropsEditor;
