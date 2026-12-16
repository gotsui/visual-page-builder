import { CSSProperties } from "react";

const justifyContentClass: Record<string, string> = {
    "flex-start": "justify-start",
    center: "justify-center",
    "flex-end": "justify-end",
    "space-between": "justify-between",
    "space-around": "justify-around",
    "space-evenly": "justify-evenly",
};

const alignItemClass: Record<string, string> = {
    "flex-start": "items-start",
    center: "items-center",
    "flex-end": "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline",
};

const flexDirectionClass: Record<string, string> = {
    row: "flex-row",
    column: "flex-col",
    "row-reverse": "flex-row-reverse",
    "column-reverse": "flex-col-reverse",
};

const flexWrapClass: Record<string, string> = {
    wrap: "flex-wrap",
    nowrap: "flex-nowrap",
    "wrap-reverse": "flex-wrap-reverse",
};

const textAlignClass: Record<string, string> = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
    justify: "text-justify",
};

const objectFitClass: Record<string, string> = {
    contain: "object-contain",
    cover: "object-cover",
    fill: "object-fill",
    none: "object-none",
    "scale-down": "object-scale-down",
};

const boxSizingClass: Record<string, string> = {
    "border-box": "box-border",
    "content-box": "box-content",
};

const spacingToken = (pxValue: string): string | null => {
    const match = /^(-?\d+(?:\.\d+)?)px$/.exec(pxValue.trim());

    if (!match) {
        return null;
    }

    const px = Number(match[1]);

    if (!Number.isFinite(px) || px % 4 !== 0) {
        return null;
    }

    const token = px / 4;

    if (token < 0 || token > 96) {
        return null;
    }

    return String(token);
};

const arbitrary = (value: string): string => {
    return value.trim().replaceAll(" ", "_");
};

const createSizeClass = (
    prefix: string,
    specialMap: Record<string, string>,
) => (value: string): string => {
    const mapped = specialMap[value];

    if (mapped) {
        return mapped;
    }

    const token = spacingToken(value);
    return token !== null ? `${prefix}-${token}` : `${prefix}-[${arbitrary(value)}]`;
};

const widthClass = createSizeClass("w", {
    "100%": "w-full",
    "100vw": "w-screen",
    auto: "w-auto",
    "fit-content": "w-fit",
});

const heightClass = createSizeClass("h", {
    "100%": "h-full",
    "100vh": "h-screen",
    auto: "h-auto",
    "fit-content": "h-fit",
});

const minWidthClass = createSizeClass("min-w", { "100%": "min-w-full" });
const maxWidthClass = createSizeClass("max-w", { "100%": "max-w-full" });
const minHeightClass = createSizeClass("min-h", { "100%": "min-h-full" });

const spacingClass = (prefix: string, value: string): string => {
    const token = spacingToken(value);
    return token !== null ? `${prefix}-${token}` : `${prefix}-[${arbitrary(value)}]`;
};

const marginClass = (prefix: string, value: string): string => {
    if (value === "auto") {
        return `${prefix}-auto`;
    }

    return spacingClass(prefix, value);
};

const fontSizeMap: Record<string, string> = {
    "12px": "text-xs",
    "14px": "text-sm",
    "16px": "text-base",
    "18px": "text-lg",
    "20px": "text-xl",
    "24px": "text-2xl",
    "30px": "text-3xl",
    "36px": "text-4xl",
};

const fontWeightMap: Record<string, string> = {
    "100": "font-thin",
    "200": "font-extralight",
    "300": "font-light",
    "400": "font-normal",
    "500": "font-medium",
    "600": "font-semibold",
    "700": "font-bold",
    "800": "font-extrabold",
    "900": "font-black",
    normal: "font-normal",
    bold: "font-bold",
};

const colorClass = (prefix: string, value: string): string => {
    const named: Record<string, string> = {
        transparent: `${prefix}-transparent`,
        inherit: `${prefix}-inherit`,
        currentColor: `${prefix}-current`,
        white: `${prefix}-white`,
        black: `${prefix}-black`,
    };

    return named[value] ?? `${prefix}-[${arbitrary(value)}]`;
};

const borderRadiusMap: Record<string, string> = {
    "0px": "rounded-none",
    "2px": "rounded-sm",
    "4px": "rounded",
    "6px": "rounded-md",
    "8px": "rounded-lg",
    "12px": "rounded-xl",
    "16px": "rounded-2xl",
    "9999px": "rounded-full",
    "50%": "rounded-full",
};

const borderWidthMap: Record<string, string> = {
    "0": "border-0",
    "0px": "border-0",
    "1px": "border",
    "2px": "border-2",
    "4px": "border-4",
    "8px": "border-8",
};

const borderStyleMap: Record<string, string> = {
    solid: "border-solid",
    dashed: "border-dashed",
    dotted: "border-dotted",
    none: "border-none",
};

const displayMap: Record<string, string> = {
    flex: "flex",
    block: "block",
    inline: "inline",
    "inline-block": "inline-block",
    "inline-flex": "inline-flex",
    grid: "grid",
    none: "hidden",
};

export const cssPropertiesToTailwind = (css: CSSProperties): string => {
    const classes: string[] = [];

    const push = (value: string | undefined) => {
        if (value && value.length > 0) {
            classes.push(value);
        }
    };

    if (css.display) {
        const val = String(css.display);
        push(displayMap[val] ?? `[display:${arbitrary(val)}]`);
    }
    if (css.flexDirection) {
        push(flexDirectionClass[String(css.flexDirection)]);
    }
    if (css.flexWrap) {
        push(flexWrapClass[String(css.flexWrap)]);
    }
    if (css.gridTemplateColumns) {
        const val = String(css.gridTemplateColumns);
        const repeatMatch = /^repeat\((\d+),\s*minmax\(0,\s*1fr\)\)$/.exec(val);
        if (repeatMatch) {
            push(`grid-cols-${repeatMatch[1]}`);
        } else {
            push(`grid-cols-[${arbitrary(val)}]`);
        }
    }
    if (css.justifyContent) {
        push(justifyContentClass[String(css.justifyContent)]);
    }
    if (css.justifyItems) {
        const justifyItemsClass: Record<string, string> = {
            start: "justify-items-start",
            center: "justify-items-center",
            end: "justify-items-end",
            stretch: "justify-items-stretch",
        };
        push(justifyItemsClass[String(css.justifyItems)]);
    }
    if (css.alignItems) {
        push(alignItemClass[String(css.alignItems)]);
    }
    if (css.gap) {
        push(spacingClass("gap", String(css.gap)));
    }
    if (css.width) {
        push(widthClass(String(css.width)));
    }
    if (css.height) {
        push(heightClass(String(css.height)));
    }
    if (css.flex) {
        push(String(css.flex) === "1 1 0%" ? "flex-1" : `flex-[${arbitrary(String(css.flex))}]`);
    }
    if (css.minWidth) {
        push(minWidthClass(String(css.minWidth)));
    }
    if (css.maxWidth) {
        push(maxWidthClass(String(css.maxWidth)));
    }
    if (css.minHeight) {
        push(minHeightClass(String(css.minHeight)));
    }
    if (css.padding) {
        push(spacingClass("p", String(css.padding)));
    }
    if (css.paddingTop) {
        push(spacingClass("pt", String(css.paddingTop)));
    }
    if (css.paddingRight) {
        push(spacingClass("pr", String(css.paddingRight)));
    }
    if (css.paddingBottom) {
        push(spacingClass("pb", String(css.paddingBottom)));
    }
    if (css.paddingLeft) {
        push(spacingClass("pl", String(css.paddingLeft)));
    }
    if (css.margin) {
        push(marginClass("m", String(css.margin)));
    }
    if (css.marginTop) {
        push(marginClass("mt", String(css.marginTop)));
    }
    if (css.marginRight) {
        push(marginClass("mr", String(css.marginRight)));
    }
    if (css.marginBottom) {
        push(marginClass("mb", String(css.marginBottom)));
    }
    if (css.marginLeft) {
        push(marginClass("ml", String(css.marginLeft)));
    }
    if (css.backgroundColor) {
        push(colorClass("bg", String(css.backgroundColor)));
    }
    if (css.color) {
        push(colorClass("text", String(css.color)));
    }
    if (css.fontSize) {
        const val = String(css.fontSize);
        push(fontSizeMap[val] ?? `text-[${arbitrary(val)}]`);
    }
    if (css.fontWeight) {
        const val = String(css.fontWeight);
        push(fontWeightMap[val] ?? `font-[${arbitrary(val)}]`);
    }
    if (css.textAlign) {
        push(textAlignClass[String(css.textAlign)]);
    }
    if (css.borderWidth) {
        const val = String(css.borderWidth);
        push(borderWidthMap[val] ?? `border-[${arbitrary(val)}]`);
    }
    if (css.borderStyle) {
        const val = String(css.borderStyle);
        push(borderStyleMap[val] ?? `border-[${arbitrary(val)}]`);
    }
    if (css.borderColor) {
        push(colorClass("border", String(css.borderColor)));
    }
    if (css.borderRadius) {
        const val = String(css.borderRadius);
        push(borderRadiusMap[val] ?? `rounded-[${arbitrary(val)}]`);
    }
    if (css.objectFit) {
        push(objectFitClass[String(css.objectFit)]);
    }
    if (css.boxSizing) {
        push(boxSizingClass[String(css.boxSizing)]);
    }

    return classes.filter(Boolean).join(" ");
};
