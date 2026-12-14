"use client";

import { ComponentType, CSSProperties, ReactNode } from "react";
import {
    assertNever,
    BuilderNode,
    NodeOf,
    NodePropsOf,
    NodePropsUpdate,
    NodeType,
} from "../domain/schema";
import ButtonNodeView from "./canvas/nodes/ButtonNodeView";
import AccordionNodeView from "./canvas/nodes/AccordionNodeView";
import CheckboxNodeView from "./canvas/nodes/CheckboxNodeView";
import ContainerNodeView from "./canvas/nodes/ContainerNodeView";
import ImageNodeView from "./canvas/nodes/ImageNodeView";
import InputNodeView from "./canvas/nodes/InputNodeView";
import RadioNodeView from "./canvas/nodes/RadioNodeView";
import SelectNodeView from "./canvas/nodes/SelectNodeView";
import SpacerNodeView from "./canvas/nodes/SpacerNodeView";
import TableNodeView from "./canvas/nodes/TableNodeView";
import TextNodeView from "./canvas/nodes/TextNodeView";
import ButtonPropsEditor from "./inspector/editors/ButtonPropsEditor";
import AccordionPropsEditor from "./inspector/editors/AccordionPropsEditor";
import CheckboxPropsEditor from "./inspector/editors/CheckboxPropsEditor";
import ContainerPropsEditor from "./inspector/editors/ContainerPropsEditor";
import ImagePropsEditor from "./inspector/editors/ImagePropsEditor";
import InputPropsEditor from "./inspector/editors/InputPropsEditor";
import RadioPropsEditor from "./inspector/editors/RadioPropsEditor";
import SelectPropsEditor from "./inspector/editors/SelectPropsEditor";
import SpacerPropsEditor from "./inspector/editors/SpacerPropsEditor";
import TablePropsEditor from "./inspector/editors/TablePropsEditor";
import TextPropsEditor from "./inspector/editors/TextPropsEditor";

export type NodeViewProps<T extends NodeType> = {
    node: NodeOf<T>;
    style: CSSProperties;
    isEdit: boolean;
    children?: ReactNode;
};

export type NodeEditorProps<T extends NodeType> = {
    node: NodeOf<T>;
    onCommitProps: (props: NodePropsOf<T>) => void;
};

type NodeUiEntry<T extends NodeType> = {
    View: ComponentType<NodeViewProps<T>>;
    Editor: ComponentType<NodeEditorProps<T>>;
};

export const nodeUiRegistry: { [K in NodeType]: NodeUiEntry<K> } = {
    container: { View: ContainerNodeView, Editor: ContainerPropsEditor },
    accordion: { View: AccordionNodeView, Editor: AccordionPropsEditor },
    text: { View: TextNodeView, Editor: TextPropsEditor },
    button: { View: ButtonNodeView, Editor: ButtonPropsEditor },
    image: { View: ImageNodeView, Editor: ImagePropsEditor },
    input: { View: InputNodeView, Editor: InputPropsEditor },
    checkbox: { View: CheckboxNodeView, Editor: CheckboxPropsEditor },
    radio: { View: RadioNodeView, Editor: RadioPropsEditor },
    select: { View: SelectNodeView, Editor: SelectPropsEditor },
    spacer: { View: SpacerNodeView, Editor: SpacerPropsEditor },
    table: { View: TableNodeView, Editor: TablePropsEditor },
};

export const renderNodeView = (
    node: BuilderNode,
    style: CSSProperties,
    isEdit: boolean,
    children?: ReactNode,
): ReactNode => {
    switch (node.type) {
        case "container": {
            const { View } = nodeUiRegistry.container;
            return (
                <View node={node} style={style} isEdit={isEdit}>
                    {children}
                </View>
            );
        }
        case "accordion": {
            const { View } = nodeUiRegistry.accordion;
            return (
                <View node={node} style={style} isEdit={isEdit}>
                    {children}
                </View>
            );
        }
        case "text": {
            const { View } = nodeUiRegistry.text;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "button": {
            const { View } = nodeUiRegistry.button;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "image": {
            const { View } = nodeUiRegistry.image;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "input": {
            const { View } = nodeUiRegistry.input;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "checkbox": {
            const { View } = nodeUiRegistry.checkbox;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "radio": {
            const { View } = nodeUiRegistry.radio;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "select": {
            const { View } = nodeUiRegistry.select;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "spacer": {
            const { View } = nodeUiRegistry.spacer;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        case "table": {
            const { View } = nodeUiRegistry.table;
            return <View node={node} style={style} isEdit={isEdit} />;
        }
        default:
            return assertNever(node);
    }
};

export const renderNodeEditor = (
    node: BuilderNode,
    onCommit: (update: NodePropsUpdate) => void,
): ReactNode => {
    switch (node.type) {
        case "container": {
            const { Editor } = nodeUiRegistry.container;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "container", props })}
                />
            );
        }
        case "accordion": {
            const { Editor } = nodeUiRegistry.accordion;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "accordion", props })}
                />
            );
        }
        case "text": {
            const { Editor } = nodeUiRegistry.text;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "text", props })}
                />
            );
        }
        case "button": {
            const { Editor } = nodeUiRegistry.button;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "button", props })}
                />
            );
        }
        case "image": {
            const { Editor } = nodeUiRegistry.image;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "image", props })}
                />
            );
        }
        case "input": {
            const { Editor } = nodeUiRegistry.input;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "input", props })}
                />
            );
        }
        case "checkbox": {
            const { Editor } = nodeUiRegistry.checkbox;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "checkbox", props })}
                />
            );
        }
        case "radio": {
            const { Editor } = nodeUiRegistry.radio;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "radio", props })}
                />
            );
        }
        case "select": {
            const { Editor } = nodeUiRegistry.select;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "select", props })}
                />
            );
        }
        case "spacer": {
            const { Editor } = nodeUiRegistry.spacer;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "spacer", props })}
                />
            );
        }
        case "table": {
            const { Editor } = nodeUiRegistry.table;
            return (
                <Editor
                    key={node.id}
                    node={node}
                    onCommitProps={(props) => onCommit({ nodeType: "table", props })}
                />
            );
        }
        default:
            return assertNever(node);
    }
};
