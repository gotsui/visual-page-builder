"use client";

import { CSSProperties } from "react";
import { TextNode, TextTag } from "../../../domain/schema";

const textTagClassMap: Record<TextTag, string | undefined> = {
    p: undefined,
    h1: "text-4xl font-extrabold tracking-tight",
    h2: "text-3xl font-bold tracking-tight",
    h3: "text-2xl font-bold",
    h4: "text-xl font-semibold",
    span: undefined,
};

type TextNodeViewProps = {
    node: TextNode;
    style: CSSProperties;
};

const TextNodeView = ({ node, style }: TextNodeViewProps) => {
    const Tag = node.props.tag;

    return (
        <Tag className={textTagClassMap[Tag]} style={style}>
            {node.props.content}
        </Tag>
    );
};

export default TextNodeView;
