import { z } from "zod";
import { NodeTypeSchema } from "../domain/schema";

export const DragDataSchema = z.discriminatedUnion("source", [
    z.object({
        source: z.literal("palette"),
        nodeType: NodeTypeSchema,
    }),
    z.object({
        source: z.literal("canvas"),
        nodeId: z.string().uuid(),
    }),
]);
export type DragData = z.infer<typeof DragDataSchema>;

export const parseDragData = (data: unknown): DragData | null => {
    const result = DragDataSchema.safeParse(data);
    return result.success ? result.data : null;
};

export const DropDataSchema = z.object({
    kind: z.literal("container-drop"),
    nodeId: z.string().uuid(),
});
export type DropData = z.infer<typeof DropDataSchema>;

const CONTAINER_DROP_PREFIX = "container-drop:";

export const containerDropId = (nodeId: string): string => {
    return `${CONTAINER_DROP_PREFIX}${nodeId}`;
};

export const parseContainerDropId = (id: string): string | null => {
    if (!id.startsWith(CONTAINER_DROP_PREFIX)) {
        return null;
    }

    return id.slice(CONTAINER_DROP_PREFIX.length);
};
