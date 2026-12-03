"use client";

import {
    ImageNode,
    ImageProps,
    ObjectFit,
    objectFits,
} from "../../../domain/schema";
import { SelectField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type ImagePropsEditorProps = {
    node: ImageNode;
    onCommitProps: (props: ImageProps) => void;
};

const ImagePropsEditor = ({ node, onCommitProps }: ImagePropsEditorProps) => {
    const { draft, setField, commit } = useLocalDraft(node.props, onCommitProps);

    return (
        <>
            <TextField
                label="画像 URL"
                type="url"
                value={draft.src}
                onChange={(value) => setField("src", value)}
                onBlur={commit}
            />
            <TextField
                label="代替テキスト"
                value={draft.alt}
                onChange={(value) => setField("alt", value)}
                onBlur={commit}
            />
            <SelectField<ObjectFit>
                label="object-fit"
                value={draft.objectFit}
                options={objectFits}
                onChange={(value) => setField("objectFit", value)}
                onBlur={commit}
            />
        </>
    );
};

export default ImagePropsEditor;
