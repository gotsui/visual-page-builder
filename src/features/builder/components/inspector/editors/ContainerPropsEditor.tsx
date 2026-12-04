"use client";

import { ContainerNode, ContainerProps } from "../../../domain/schema";
import { CheckboxField } from "../fields";

type ContainerPropsEditorProps = {
    node: ContainerNode;
    onCommitProps: (props: ContainerProps) => void;
};

const ContainerPropsEditor = ({ node, onCommitProps }: ContainerPropsEditorProps) => {
    const commitFullWidth = (fullWidth: boolean) => {
        onCommitProps({
            ...node.props,
            fullWidth,
        });
    };

    return (
        <CheckboxField
            label="横幅をいっぱいに広げる"
            checked={node.props.fullWidth ?? false}
            onChange={commitFullWidth}
        />
    );
};

export default ContainerPropsEditor;
