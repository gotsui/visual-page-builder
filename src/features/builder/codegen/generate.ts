import { CSSProperties } from "react";
import { assertNever, PageDocument } from "../domain/schema";
import { cssObjectToInline, pageLayoutToCssObject, sanitizeCss } from "../style/css";
import { cssPropertiesToTailwind } from "../style/tailwind";
import { AttrValue, toNodeViewModel, ViewChild, ViewElement } from "./view-model";

export const codegenFormats = ["html", "jsx", "tailwind"] as const;
export type CodegenFormat = (typeof codegenFormats)[number];

export type CodegenOptions = {
    format?: CodegenFormat;
    indentSize?: number;
    includePageWrapper?: boolean;
};

const escapeHtml = (text: string): string => {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
};

const escapeJsxText = (text: string): string => {
    return text
        .replaceAll("{", "&#123;")
        .replaceAll("}", "&#125;");
};

const formatText = (text: string, format: CodegenFormat): string => {
    return format === "html" ? escapeHtml(text) : escapeJsxText(text);
};

const cssObjectToJsx = (css: CSSProperties): string => {
    const clean = sanitizeCss(css);
    const entries = Object.entries(clean);

    if (entries.length === 0) {
        return "{{}}";
    }

    const body = entries
        .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
        .join(", ");
    return `{{ ${body} }}`;
};

type EmitContext = {
    format: CodegenFormat;
    indentSize: number;
};

const formatAttr = (
    key: string,
    value: AttrValue,
    format: CodegenFormat,
): string | null => {
    const attrKey = format === "html" ? key : key === "class" ? "className" : key;

    if (typeof value === "boolean") {
        return value ? attrKey : null;
    }

    if (format === "html") {
        return `${attrKey}="${escapeHtml(value)}"`;
    }

    return `${attrKey}=${JSON.stringify(value)}`;
};

const openTag = (
    element: ViewElement,
    ctx: EmitContext,
): string => {
    const attrParts: string[] = [];

    for (const [key, value] of Object.entries(element.attrs)) {
        const formatted = formatAttr(key, value, ctx.format);
        if (formatted) {
            attrParts.push(formatted);
        }
    }

    const cleanCss = sanitizeCss(element.css);

    if (ctx.format === "tailwind") {
        const className = cssPropertiesToTailwind(cleanCss);

        if (className.length > 0) {
            attrParts.push(`className=${JSON.stringify(className)}`);
        }
    } else if (Object.keys(cleanCss).length > 0) {
        if (ctx.format === "html") {
            attrParts.push(`style="${escapeHtml(cssObjectToInline(cleanCss))}"`);
        } else {
            attrParts.push(`style=${cssObjectToJsx(cleanCss)}`);
        }
    }

    const attrStr = attrParts.length > 0 ? ` ${attrParts.join(" ")}` : "";

    if (element.kind === "void") {
        return `<${element.tag}${attrStr} />`;
    }

    return `<${element.tag}${attrStr}>`;
};

const emitChild = (
    child: ViewChild,
    ctx: EmitContext,
    depth: number,
): string => {
    switch (child.kind) {
        case "text": {
            const pad = " ".repeat(ctx.indentSize * depth);
            return `${pad}${formatText(child.value, ctx.format)}`;
        }
        case "node":
            return emitViewElement(
                toNodeViewModel(child.node, "lg", child.gridItem),
                ctx,
                depth,
            );
        case "element":
        case "void":
            return emitViewElement(child, ctx, depth);
        default:
            return assertNever(child);
    }
};

const emitViewElement = (
    element: ViewElement,
    ctx: EmitContext,
    depth: number,
): string => {
    const pad = " ".repeat(ctx.indentSize * depth);

    if (element.kind === "void") {
        return `${pad}${openTag(element, ctx)}`;
    }

    if (element.children.length === 0) {
        return `${pad}${openTag(element, ctx)}</${element.tag}>`;
    }

    if (element.children.length === 1 && element.children[0].kind === "text") {
        const text = formatText(element.children[0].value, ctx.format);
        return `${pad}${openTag(element, ctx)}${text}</${element.tag}>`;
    }

    const inner = element.children
        .map((child) => emitChild(child, ctx, depth + 1))
        .join("\n");

    return `${pad}${openTag(element, ctx)}\n${inner}\n${pad}</${element.tag}>`;
};

export const generateCode = (
    document: PageDocument,
    options: CodegenOptions = {},
): string => {
    const format = options.format ?? "html";
    const indentSize = options.indentSize ?? 2;
    const includePageWrapper = options.includePageWrapper ?? true;

    const ctx: EmitContext = { format, indentSize };
    const rootElement = toNodeViewModel(document.root, "lg");
    if (document.pageLayout.heightMode === "screen") {
        rootElement.css = {
            ...rootElement.css,
            height: includePageWrapper ? "100%" : "100vh",
        };
    }
    const body = emitViewElement(rootElement, ctx, includePageWrapper ? 1 : 0);

    if (!includePageWrapper) {
        return body.trimEnd() + "\n";
    }

    const pageCss = sanitizeCss(pageLayoutToCssObject(document.pageLayout, "export"));
    const wrapperElement: ViewElement = {
        kind: "element",
        tag: "div",
        attrs: {},
        css: pageCss,
        children: [],
    };

    const open = openTag(wrapperElement, ctx);
    return `${open}\n${body}\n</div>\n`;
};
