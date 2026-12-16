import { z } from "zod";

export const justifyOptions = ["start", "center", "end", "between", "around"] as const;
export const JustifySchema = z.enum(justifyOptions);
export type Justify = z.infer<typeof JustifySchema>;

export const alignOptions = ["start", "center", "end", "stretch"] as const;
export const AlignSchema = z.enum(alignOptions);
export type Align = z.infer<typeof AlignSchema>;

export const breakpoints = ["lg", "md", "sm", "base"] as const;
export const BreakpointSchema = z.enum(breakpoints);
export type Breakpoint = z.infer<typeof BreakpointSchema>;

export const layoutDirections = ["row", "column"] as const;
export const LayoutDirectionSchema = z.enum(layoutDirections);
export type LayoutDirection = z.infer<typeof LayoutDirectionSchema>;

export const layoutTypes = ["flex", "grid"] as const;
export const LayoutTypeSchema = z.enum(layoutTypes);
export type LayoutType = z.infer<typeof LayoutTypeSchema>;

export const LayoutConfigSchema = z.object({
    display: LayoutTypeSchema.default("flex"),
    direction: LayoutDirectionSchema.default("column"),
    justify: JustifySchema.default("start"),
    align: AlignSchema.default("start"),
    gap: z.number().min(0).default(4),
    wrap: z.boolean().default(false),
    gridColumns: z.number().int().min(1).max(12).default(3),
});
export type LayoutConfig = z.infer<typeof LayoutConfigSchema>;

export const textAlignOptions = ["left", "center", "right", "justify"] as const;
export const TextAlignSchema = z.enum(textAlignOptions);
export type TextAlign = z.infer<typeof TextAlignSchema>;

export const StyleValueSchema = z.object({
    width: z.string().optional(),
    height: z.string().optional(),
    flex: z.string().optional(),
    minWidth: z.string().optional(),
    maxWidth: z.string().optional(),
    minHeight: z.string().optional(),
    maxHeight: z.string().optional(),
    margin: z.string().optional(),
    marginTop: z.string().optional(),
    marginRight: z.string().optional(),
    marginBottom: z.string().optional(),
    marginLeft: z.string().optional(),
    padding: z.string().optional(),
    paddingTop: z.string().optional(),
    paddingRight: z.string().optional(),
    paddingBottom: z.string().optional(),
    paddingLeft: z.string().optional(),
    backgroundColor: z.string().optional(),
    color: z.string().optional(),
    fontSize: z.string().optional(),
    fontWeight: z.string().optional(),
    textAlign: TextAlignSchema.optional(),
    borderWidth: z.string().optional(),
    borderStyle: z.string().optional(),
    borderColor: z.string().optional(),
    borderRadius: z.string().optional(),
}).strict();
export type StyleValue = z.infer<typeof StyleValueSchema>;

export const ResponsiveStyleSchema = z.object({
    lg: StyleValueSchema.optional(),
    md: StyleValueSchema.optional(),
    sm: StyleValueSchema.optional(),
    base: StyleValueSchema.default({}),
});
export type ResponsiveStyle = z.infer<typeof ResponsiveStyleSchema>;

export const PageLayoutSchema = z.object({
    maxWidth: z.string().default("100%"),
    padding: z.number().min(0).default(4),
    heightMode: z.enum(["content", "screen"]).default("content"),
    justify: z.enum(["start", "center", "end"]).default("start"),
    align: AlignSchema.default("start"),
    background: z.string().optional(),
});
export type PageLayout = z.infer<typeof PageLayoutSchema>;

export const createDefaultLayout = (): LayoutConfig => {
    return LayoutConfigSchema.parse({});
};

export const createDefaultStyle = (
    overrides?: Partial<StyleValue>,
): ResponsiveStyle => {
    return ResponsiveStyleSchema.parse({
        base: overrides ?? {},
    });
};

export const createDefaultPageLayout = (): PageLayout => {
    return PageLayoutSchema.parse({});
};
