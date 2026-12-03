import { z } from "zod";
import { ContainerNodeSchema } from "./node";
import { BreakpointSchema, PageLayoutSchema } from "./style";

export const PageDocumentSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1).default("無題のページ"),
    root: ContainerNodeSchema,
    pageLayout: PageLayoutSchema,
    version: z.number().int().positive().default(1),
    updatedAt: z.string().datetime(),
});
export type PageDocument = z.infer<typeof PageDocumentSchema>;

export const previewModes = ["edit", "preview"] as const;
export const PreviewModeSchema = z.enum(previewModes);
export type PreviewMode = z.infer<typeof PreviewModeSchema>;

export const UiStateSchema = z.object({
    selectedNodeId: z.string().uuid().nullable().default(null),
    hoveredNodeId: z.string().uuid().nullable().default(null),
    previewMode: PreviewModeSchema.default("edit"),
    previewBreakpoint: BreakpointSchema.default("lg"),
    isDragging: z.boolean().default(false),
});
export type UiState = z.infer<typeof UiStateSchema>;
