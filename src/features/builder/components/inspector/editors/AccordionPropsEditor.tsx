"use client";

import { AccordionNode, AccordionProps } from "../../../domain/schema";
import { CheckboxField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type AccordionPropsEditorProps = {
    node: AccordionNode;
    onCommitProps: (props: AccordionProps) => void;
};

const AccordionPropsEditor = ({ node, onCommitProps }: AccordionPropsEditorProps) => {
    const { draft, setDraft, setField, commit: commitDraft } = useLocalDraft(
        node.props,
        onCommitProps,
    );

    const commit = <K extends keyof AccordionProps>(key: K, value: AccordionProps[K]) => {
        const next = { ...draft, [key]: value };
        setDraft(next);
        onCommitProps(next);
    };

    return (
        <>
            <TextField
                label="見出し"
                value={draft.title}
                onChange={(title) => setField("title", title)}
                onBlur={commitDraft}
            />
            <CheckboxField
                label="初期状態で開く"
                checked={draft.defaultOpen}
                onChange={(defaultOpen) => commit("defaultOpen", defaultOpen)}
            />
            <CheckboxField
                label="横幅をいっぱいに広げる"
                checked={draft.fullWidth}
                onChange={(fullWidth) => commit("fullWidth", fullWidth)}
            />
        </>
    );
};

export default AccordionPropsEditor;
