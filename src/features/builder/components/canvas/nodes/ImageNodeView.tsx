"use client";

import { CSSProperties } from "react";
import { ImageNode } from "../../../domain/schema";

type ImageNodeViewProps = {
    node: ImageNode;
    style: CSSProperties;
};

const ImageNodeView = ({ node, style }: ImageNodeViewProps) => {
    const { src, alt, objectFit } = node.props;

    if (!src) {
        return (
            <div
                style={style}
                className="flex h-24 w-40 items-center justify-center bg-slate-100 text-xs text-slate-400"
            >
                画像未設定
            </div>
        );
    }

    return <img src={src} alt={alt} style={{ ...style, objectFit }} />;
};

export default ImageNodeView;
