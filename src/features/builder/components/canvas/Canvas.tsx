"use client";

import { MouseEvent } from "react";
import { Breakpoint } from "../../domain/schema";
import { useDocumentStore } from "../../store/document-context";
import { pageLayoutToCssObject } from "../../style/css";
import NodeRenderer from "./NodeRenderer";

const breakpointWidthMap: Record<Breakpoint, number> = {
    base: 375,
    sm: 640,
    md: 768,
    lg: 1024,
};

export const Canvas = () => {
    const { state, selectNode } = useDocumentStore();
    const { document, ui } = state;
    const isEdit = ui.previewMode === "edit";
    const previewWidth = breakpointWidthMap[ui.previewBreakpoint];
    const isEmpty = document.root.children.length === 0;

    const handleBackgroundClick = (event: MouseEvent<HTMLDivElement>) => {
        if (!isEdit) {
            return;
        }

        if (event.target === event.currentTarget) {
            selectNode(null);
        }
    };

    return (
        <main className="flex min-h-0 flex-1 flex-col overflow-auto bg-slate-100">
            <div className="flex flex-1 justify-center p-6">
                <div
                    className="flex min-h-120 flex-col bg-white shadow-sm transition-[width] duration-200"
                    style={{
                        width: "100%",
                        maxWidth: previewWidth,
                    }}
                >
                    <div
                        className="relative min-h-120 w-full flex-1"
                        style={pageLayoutToCssObject(document.pageLayout, "canvas")}
                        onClick={handleBackgroundClick}
                        role="presentation"
                    >
                        <NodeRenderer node={document.root} isRoot />
                        {isEdit && isEmpty ? (
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                <p className="text-sm text-slate-400">
                                    パレットから要素をドラッグまたはクリックで追加
                                </p>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </main>
    );
};
