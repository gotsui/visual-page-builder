import { CSSProperties } from "react";
import {
    Align,
    Breakpoint,
    breakpoints,
    Justify,
    LayoutConfig,
    PageLayout,
    ResponsiveStyle,
    StyleValue,
} from "../domain/schema";

export const justifyMap: Record<Justify, CSSProperties["justifyContent"]> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between",
    around: "space-around",
};

export const alignMap: Record<Align, CSSProperties["alignItems"]> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
};

export const spacingToPx = (value: number): string => {
    return `${value * 4}px`;
};

export const layoutToCssObject = (layout: LayoutConfig | undefined): CSSProperties => {
    if (!layout) {
        return {
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
        };
    }

    if (layout.display === "grid") {
        return {
            display: "grid",
            gridTemplateColumns: `repeat(${layout.gridColumns}, minmax(0, 1fr))`,
            alignItems: alignMap[layout.align],
            justifyItems: layout.justify === "start"
                ? "start"
                : layout.justify === "center"
                    ? "center"
                    : layout.justify === "end"
                        ? "end"
                        : "stretch",
            gap: spacingToPx(layout.gap),
        };
    }

    return {
        display: "flex",
        flexDirection: layout.direction,
        justifyContent: justifyMap[layout.justify],
        alignItems: alignMap[layout.align],
        gap: spacingToPx(layout.gap),
        flexWrap: layout.wrap ? "wrap" : "nowrap",
    };
};

export const styleValueToCssObject = (value: StyleValue): CSSProperties => {
    return {
        width: value.width || undefined,
        height: value.height || undefined,
        flex: value.flex || undefined,
        minWidth: value.minWidth || undefined,
        maxWidth: value.maxWidth || undefined,
        minHeight: value.minHeight || undefined,
        maxHeight: value.maxHeight || undefined,
        margin: value.margin || undefined,
        marginTop: value.marginTop || undefined,
        marginRight: value.marginRight || undefined,
        marginBottom: value.marginBottom || undefined,
        marginLeft: value.marginLeft || undefined,
        padding: value.padding || undefined,
        paddingTop: value.paddingTop || undefined,
        paddingRight: value.paddingRight || undefined,
        paddingBottom: value.paddingBottom || undefined,
        paddingLeft: value.paddingLeft || undefined,
        backgroundColor: value.backgroundColor || undefined,
        color: value.color || undefined,
        fontSize: value.fontSize || undefined,
        fontWeight: value.fontWeight || undefined,
        textAlign: value.textAlign || undefined,
        borderWidth: value.borderWidth || undefined,
        borderStyle: value.borderStyle || undefined,
        borderColor: value.borderColor || undefined,
        borderRadius: value.borderRadius || undefined,
    };
};

export const resolveStyle = (style: ResponsiveStyle, breakpoint: Breakpoint): StyleValue => {
    if (breakpoint === "base") {
        return { ...style.base };
    }

    const endIndex = breakpoints.indexOf(breakpoint);
    const responsiveKeys = breakpoints.slice(0, endIndex);

    return [
        "base",
        ...responsiveKeys,
    ].reduce<StyleValue>((acc, key) => {
        const layer = style[key as Breakpoint];
        return layer ? { ...acc, ...layer } : acc;
    }, {});
};

export const pageLayoutToCssObject = (
    pageLayout: PageLayout,
    target: "canvas" | "export" = "canvas",
): CSSProperties => {
    const style: CSSProperties = {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: pageLayout.maxWidth,
        ...(pageLayout.heightMode === "screen"
            ? target === "export"
                ? { position: "fixed", inset: 0, height: "100vh" }
                : { height: "100%" }
            : {}),
        padding: spacingToPx(pageLayout.padding),
        justifyContent: justifyMap[pageLayout.justify],
        alignItems: alignMap[pageLayout.align],
        boxSizing: "border-box",
    };

    if (pageLayout.background !== undefined) {
        style.backgroundColor = pageLayout.background;
    }

    return style;
};

export const mergeCss = (...parts: Array<CSSProperties | undefined>): CSSProperties => {
    let result: CSSProperties = {};

    for (const part of parts) {
        if (!part) {
            continue;
        }

        result = { ...result, ...part };
    }

    return result;
};

export const sanitizeCss = (css: CSSProperties): CSSProperties => {
    const result: CSSProperties = {};

    for (const [key, value] of Object.entries(css)) {
        if (value === undefined || value === null) {
            continue;
        }

        if (typeof value === "object") {
            continue;
        }

        if (typeof value === "string" && value.length === 0) {
            continue;
        }

        if (value === "undefined" || value === "null") {
            continue;
        }

        Object.assign(result, { [key]: value });
    }

    return result;
};

export const cssObjectToInline = (css: CSSProperties): string => {
    return Object.entries(sanitizeCss(css))
        .map(([key, value]) => {
            const kebab = key.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`);
            return `${kebab}: ${value}`;
        })
        .join("; ");
};
