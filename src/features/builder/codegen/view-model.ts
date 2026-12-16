import { CSSProperties } from "react";
import {
    AccordionNode,
    assertNever,
    Breakpoint,
    BuilderNode,
    ButtonNode,
    CheckboxNode,
    ContainerNode,
    ImageNode,
    InputNode,
    RadioNode,
    SelectNode,
    SpacerNode,
    TableNode,
    TextNode,
} from "../domain/schema";
import {
    layoutToCssObject,
    mergeCss,
    resolveStyle,
    sanitizeCss,
    styleValueToCssObject,
} from "../style/css";

export type AttrValue = string | boolean;

export type ViewElement =
    | {
        kind: "element";
        tag: string;
        attrs: Record<string, AttrValue>;
        css: CSSProperties;
        children: ViewChild[];
    }
    | {
        kind: "void";
        tag: string;
        attrs: Record<string, AttrValue>;
        css: CSSProperties;
    };

export type ViewChild =
    | ViewElement
    | { kind: "text"; value: string }
    | { kind: "node"; node: BuilderNode; gridItem?: boolean };

const textChild = (value: string): ViewChild => ({ kind: "text", value });

const buildContainerView = (
    node: ContainerNode,
    styleCss: CSSProperties,
): ViewElement => {
    const attrs: Record<string, AttrValue> = {};

    if (node.props.role) {
        attrs.role = node.props.role;
    }

    return {
        kind: "element",
        tag: "div",
        attrs,
        css: sanitizeCss(mergeCss(
            styleCss,
            layoutToCssObject(node.layout),
            { width: styleCss.width ?? (node.props.fullWidth ? "100%" : "auto") },
        )),
        children: node.children.map((child): ViewChild => ({
            kind: "node",
            node: child,
            gridItem: node.layout.display === "grid",
        })),
    };
};

const buildAccordionView = (
    node: AccordionNode,
    styleCss: CSSProperties,
): ViewElement => {
    return {
        kind: "element",
        tag: "details",
        attrs: { open: node.props.defaultOpen },
        css: sanitizeCss(mergeCss(
            styleCss,
            { width: styleCss.width ?? (node.props.fullWidth ? "100%" : "auto") },
        )),
        children: [
            {
                kind: "element",
                tag: "summary",
                attrs: {},
                css: {},
                children: [textChild(node.props.title)],
            },
            {
                kind: "element",
                tag: "div",
                attrs: {},
                css: sanitizeCss(layoutToCssObject(node.layout)),
                children: node.children.map((child): ViewChild => ({
                    kind: "node",
                    node: child,
                    gridItem: node.layout.display === "grid",
                })),
            },
        ],
    };
};

const buildTextView = (
    node: TextNode,
    styleCss: CSSProperties,
): ViewElement => {
    return {
        kind: "element",
        tag: node.props.tag,
        attrs: {},
        css: sanitizeCss(styleCss),
        children: [textChild(node.props.content)],
    };
};

const buildButtonView = (
    node: ButtonNode,
    styleCss: CSSProperties,
): ViewElement => {
    return {
        kind: "element",
        tag: "button",
        attrs: {
            type: "button",
            "data-variant": node.props.variant,
        },
        css: sanitizeCss(styleCss),
        children: [textChild(node.props.label)],
    };
};

const buildImageView = (
    node: ImageNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { src, alt, objectFit } = node.props;

    if (!src) {
        return {
            kind: "element",
            tag: "div",
            attrs: {},
            css: sanitizeCss(styleCss),
            children: [textChild("画像未設定")],
        };
    }

    return {
        kind: "void",
        tag: "img",
        attrs: { src, alt },
        css: sanitizeCss({ ...styleCss, objectFit }),
    };
};

const buildInputView = (
    node: InputNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { label, placeholder, inputType } = node.props;

    if (label.length === 0) {
        return {
            kind: "void",
            tag: "input",
            attrs: {
                type: inputType,
                placeholder,
            },
            css: sanitizeCss(styleCss),
        };
    }

    return {
        kind: "element",
        tag: "label",
        attrs: {},
        css: sanitizeCss(styleCss),
        children: [
            {
                kind: "element",
                tag: "span",
                attrs: {},
                css: {},
                children: [textChild(label)],
            },
            {
                kind: "void",
                tag: "input",
                attrs: {
                    type: inputType,
                    placeholder,
                },
                css: {},
            },
        ],
    };
};

const buildCheckboxView = (
    node: CheckboxNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { label, checked, disabled } = node.props;
    const inputAttrs: Record<string, AttrValue> = {
        type: "checkbox",
        checked,
        disabled,
    };

    if (label.length === 0) {
        return {
            kind: "void",
            tag: "input",
            attrs: inputAttrs,
            css: sanitizeCss(styleCss),
        };
    }

    return {
        kind: "element",
        tag: "label",
        attrs: {},
        css: sanitizeCss(styleCss),
        children: [
            {
                kind: "void",
                tag: "input",
                attrs: inputAttrs,
                css: {},
            },
            {
                kind: "element",
                tag: "span",
                attrs: {},
                css: {},
                children: [textChild(label)],
            },
        ],
    };
};

const buildRadioView = (
    node: RadioNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { label, options, selected, disabled } = node.props;
    const radioName = `radio-${node.id}`;

    return {
        kind: "element",
        tag: "div",
        attrs: { role: "radiogroup" },
        css: sanitizeCss(styleCss),
        children: [
            ...(label.length > 0
                ? [{
                    kind: "element" as const,
                    tag: "span",
                    attrs: {},
                    css: {},
                    children: [textChild(label)],
                }]
                : []),
            ...options.map((option, index): ViewElement => ({
                kind: "element",
                tag: "label",
                attrs: {},
                css: {},
                children: [
                    {
                        kind: "void",
                        tag: "input",
                        attrs: {
                            type: "radio",
                            name: radioName,
                            value: option,
                            checked: selected === option || (selected.length === 0 && index === 0),
                            disabled,
                        },
                        css: {},
                    },
                    {
                        kind: "element",
                        tag: "span",
                        attrs: {},
                        css: {},
                        children: [textChild(option)],
                    },
                ],
            })),
        ],
    };
};

const buildSelectView = (
    node: SelectNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { label, options, disabled } = node.props;
    const selectElement: ViewElement = {
        kind: "element",
        tag: "select",
        attrs: { disabled },
        css: label.length === 0 ? sanitizeCss(styleCss) : {},
        children: options.map((option) => ({
            kind: "element",
            tag: "option",
            attrs: {},
            css: {},
            children: [textChild(option)],
        })),
    };

    if (label.length === 0) {
        return selectElement;
    }

    return {
        kind: "element",
        tag: "label",
        attrs: {},
        css: sanitizeCss(styleCss),
        children: [
            {
                kind: "element",
                tag: "span",
                attrs: {},
                css: {},
                children: [textChild(label)],
            },
            selectElement,
        ],
    };
};

const buildSpacerView = (
    node: SpacerNode,
    styleCss: CSSProperties,
): ViewElement => {
    return {
        kind: "void",
        tag: "div",
        attrs: { "aria-hidden": "true" },
        css: sanitizeCss(
            mergeCss(styleCss, {
                height: `${node.props.size}px`,
                width: "100%",
            }),
        ),
    };
};

const buildTableView = (
    node: TableNode,
    styleCss: CSSProperties,
): ViewElement => {
    const { caption, headers, rows, showHeader, bordered, striped } = node.props;
    const columnCount = headers.length;
    const children: ViewChild[] = [];

    if (caption) {
        children.push({
            kind: "element",
            tag: "caption",
            attrs: {},
            css: { textAlign: "left", marginBottom: "8px" },
            children: [textChild(caption)],
        });
    }

    if (showHeader) {
        children.push({
            kind: "element",
            tag: "thead",
            attrs: {},
            css: {},
            children: [{
                kind: "element",
                tag: "tr",
                attrs: {},
                css: {},
                children: headers.map((header): ViewElement => ({
                    kind: "element",
                    tag: "th",
                    attrs: {},
                    css: {
                        padding: "8px 12px",
                        border: bordered ? "1px solid #cbd5e1" : undefined,
                        background: "#f1f5f9",
                        textAlign: "left",
                    },
                    children: [textChild(header)],
                })),
            }],
        });
    }

    children.push({
        kind: "element",
        tag: "tbody",
        attrs: {},
        css: {},
        children: rows.map((row, rowIndex): ViewElement => ({
            kind: "element",
            tag: "tr",
            attrs: {},
            css: striped && rowIndex % 2 === 1 ? { background: "#f8fafc" } : {},
            children: Array.from({ length: columnCount }, (_, columnIndex): ViewElement => ({
                kind: "element",
                tag: "td",
                attrs: {},
                css: {
                    padding: "8px 12px",
                    border: bordered ? "1px solid #cbd5e1" : undefined,
                },
                children: [textChild(row[columnIndex] ?? "")],
            })),
        })),
    });

    return {
        kind: "element",
        tag: "table",
        attrs: {},
        css: sanitizeCss(mergeCss(styleCss, {
            borderCollapse: "collapse",
            width: styleCss.width ?? "100%",
        })),
        children,
    };
};

export const toNodeViewModel = (
    node: BuilderNode,
    breakpoint: Breakpoint = "lg",
    isGridItem = false,
): ViewElement => {
    const resolved = resolveStyle(node.style, breakpoint);
    const styleCss = styleValueToCssObject(resolved);

    const element = (() => {
        switch (node.type) {
            case "container":
                return buildContainerView(node, styleCss);
            case "accordion":
                return buildAccordionView(node, styleCss);
            case "text":
                return buildTextView(node, styleCss);
            case "button":
                return buildButtonView(node, styleCss);
            case "image":
                return buildImageView(node, styleCss);
            case "input":
                return buildInputView(node, styleCss);
            case "checkbox":
                return buildCheckboxView(node, styleCss);
            case "radio":
                return buildRadioView(node, styleCss);
            case "select":
                return buildSelectView(node, styleCss);
            case "spacer":
                return buildSpacerView(node, styleCss);
            case "table":
                return buildTableView(node, styleCss);
            default:
                return assertNever(node);
        }
    })();

    return isGridItem
        ? {
            ...element,
            css: {
                ...element.css,
                width: element.css.width ?? "100%",
                minWidth: 0,
                maxWidth: "100%",
                boxSizing: "border-box",
            },
        }
        : element;
};
