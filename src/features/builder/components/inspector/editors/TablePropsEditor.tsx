"use client";

import { useState } from "react";
import { TableNode, TableProps } from "../../../domain/schema";
import { CheckboxField, TextareaField, TextField } from "../fields";
import { useLocalDraft } from "../useLocalDraft";

type TablePropsEditorProps = {
    node: TableNode;
    onCommitProps: (props: TableProps) => void;
};

const TablePropsEditor = ({ node, onCommitProps }: TablePropsEditorProps) => {
    const { draft, setDraft, setField, commit } = useLocalDraft(node.props, onCommitProps);
    const [headersText, setHeadersText] = useState(node.props.headers.join(","));
    const [rowsText, setRowsText] = useState(
        node.props.rows.map((row) => row.join(",")).join("\n"),
    );

    const commitField = <K extends keyof TableProps>(key: K, value: TableProps[K]) => {
        const next = { ...draft, [key]: value };
        setDraft(next);
        onCommitProps(next);
    };

    const updateHeaders = (value: string) => {
        setHeadersText(value);
        const headers = value.split(",").map((item) => item.trim());
        const next = { ...draft, headers };
        setDraft(next);
        onCommitProps(next);
    };

    const updateRows = (value: string) => {
        setRowsText(value);
        const rows = value
            .split(/\r?\n/)
            .filter((line) => line.trim().length > 0)
            .map((line) => line.split(",").map((item) => item.trim()));
        const next = { ...draft, rows };
        setDraft(next);
        onCommitProps(next);
    };

    return (
        <>
            <TextField
                label="キャプション"
                value={draft.caption}
                onChange={(value) => setField("caption", value)}
                onBlur={commit}
            />
            <TextField
                label="ヘッダー（カンマ区切り）"
                value={headersText}
                onChange={updateHeaders}
                onBlur={() => onCommitProps(draft)}
            />
            <TextareaField
                label="データ（1行に1レコード、カンマ区切り）"
                value={rowsText}
                onChange={updateRows}
                onBlur={() => onCommitProps(draft)}
            />
            <CheckboxField
                label="ヘッダーを表示"
                checked={draft.showHeader}
                onChange={(showHeader) => commitField("showHeader", showHeader)}
            />
            <CheckboxField
                label="罫線を表示"
                checked={draft.bordered}
                onChange={(bordered) => commitField("bordered", bordered)}
            />
            <CheckboxField
                label="縞模様を表示"
                checked={draft.striped}
                onChange={(striped) => commitField("striped", striped)}
            />
        </>
    );
};

export default TablePropsEditor;
