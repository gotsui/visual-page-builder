"use client";

import { CSSProperties, Fragment } from "react";
import { TableNode } from "../../../domain/schema";

type TableNodeViewProps = {
    node: TableNode;
    style: CSSProperties;
    isEdit?: boolean;
};

const TableNodeView = ({ node, style }: TableNodeViewProps) => {
    const { caption, headers, rows, showHeader, bordered, striped } = node.props;
    const columnCount = headers.length;

    return (
        <table
            style={{
                ...style,
                borderCollapse: "collapse",
                width: style.width ?? "100%",
            }}
        >
            {caption && <caption style={{ textAlign: "left", marginBottom: 8 }}>{caption}</caption>}
            {showHeader && (
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th
                                key={index}
                                style={{
                                    padding: "8px 12px",
                                    border: bordered ? "1px solid #cbd5e1" : undefined,
                                    background: "#f1f5f9",
                                    textAlign: "left",
                                }}
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
            )}
            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr
                        key={rowIndex}
                        style={striped && rowIndex % 2 === 1 ? { background: "#f8fafc" } : undefined}
                    >
                        {Array.from({ length: columnCount }, (_, columnIndex) => (
                            <Fragment key={columnIndex}>
                                <td
                                    style={{
                                        padding: "8px 12px",
                                        border: bordered ? "1px solid #cbd5e1" : undefined,
                                    }}
                                >
                                    {row[columnIndex] ?? ""}
                                </td>
                            </Fragment>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default TableNodeView;
