"use client";

import { ChangeEvent, useCallback, useState } from "react";
import {
    Breakpoint,
    breakpoints,
    BreakpointSchema,
    PreviewMode,
    previewModes,
    PreviewModeSchema,
} from "../domain/schema";
import { useDocumentStore } from "../store/document-context";

const previewModeLabel: Record<PreviewMode, string> = {
    edit: "編集",
    preview: "プレビュー",
};

const breakpointLabel: Record<Breakpoint, string> = {
    lg: "LG",
    md: "MD",
    sm: "SM",
    base: "Mobile",
};

type PageNameInputProps = {
    documentId: string;
    initialName: string;
    onCommit: (name: string) => void;
};

const PageNameInput = ({
    initialName,
    onCommit,
}: PageNameInputProps) => {
    const [localName, setLocalName] = useState(initialName);

    const commitName = useCallback(() => {
        const next = localName.trim();

        if (next.length === 0 || next === initialName) {
            setLocalName(initialName);
            return;
        }

        onCommit(next);
    }, [initialName, localName, onCommit]);

    return (
        <input
            type="text"
            className={[
                "min-w-0 flex-1 rounded border border-transparent bg-transparent px-2 py-1",
                "text-sm font-medium text-slate-800 outline-none",
                "hover:border-slate-200 focus:border-blue-400 focus:ring-1 focus:ring-blue-400",
            ].join(" ")}
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    e.currentTarget.blur();
                }
            }}
            aria-label="ページ名"
        />
    );
};

type BuilderHeaderProps = {
    onOpenCode: () => void;
};

const BuilderHeader = ({
    onOpenCode,
}: BuilderHeaderProps) => {
    const { state, dispatch, undo, redo, canUndo, canRedo } = useDocumentStore();
    const { document, ui } = state;

    const handleCommitName = useCallback((name: string) => {
        dispatch({ type: "UPDATE_PAGE_NAME", name });
    }, [dispatch]);

    const handleModeChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        const parsed = PreviewModeSchema.safeParse(event.target.value);

        if (parsed.success) {
            dispatch({ type: "SET_PREVIEW_MODE", mode: parsed.data });
        }
    }, [dispatch]);

    const handleBreakpointChange = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        const parsed = BreakpointSchema.safeParse(event.target.value);

        if (parsed.success) {
            dispatch({ type: "SET_PREVIEW_BREAKPOINT", breakpoint: parsed.data });
        }
    }, [dispatch]);

    return (
        <header className="flex h-12 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-3">
            <PageNameInput
                key={`${document.id}:${document.name}`}
                documentId={document.id}
                initialName={document.name}
                onCommit={handleCommitName}
            />
            <div className="flex items-center gap-1">
                <button
                    type="button"
                    className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-600 disabled:opacity-40"
                    disabled={!canUndo}
                    onClick={undo}
                >
                    Undo
                </button>
                <button
                    type="button"
                    className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-600 disabled:opacity-40"
                    disabled={!canRedo}
                    onClick={redo}
                >
                    Redo
                </button>
            </div>
            <button
                type="button"
                className="rounded border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50"
                onClick={onOpenCode}
            >
                コード
            </button>
            <label className="flex items-center gap-1 text-xs text-slate-500">
                モード
                <select
                    className="rounded border border-slate-200 bg-white px-1.5 py-1 text-xs text-slate-700"
                    value={ui.previewMode}
                    onChange={handleModeChange}
                >
                    {previewModes.map((mode) => (
                        <option key={mode} value={mode}>
                            {previewModeLabel[mode]}
                        </option>
                    ))}
                </select>
            </label>
            <label className="flex items-center gap-1 text-xs text-slate-500">
                幅
                <select
                    className="rounded border border-slate-200 bg-white px-1.5 py-1 text-xs text-slate-700"
                    value={ui.previewBreakpoint}
                    onChange={handleBreakpointChange}
                >
                    {breakpoints.map((bp) => (
                        <option key={bp} value={bp}>
                            {breakpointLabel[bp]}
                        </option>
                    ))}
                </select>
            </label>
        </header>
    );
};

export default BuilderHeader;
