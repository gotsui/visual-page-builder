import { z } from "zod";
import {
    AccordionProps,
    AccordionPropsSchema,
    ButtonProps,
    ButtonPropsSchema,
    CheckboxProps,
    CheckboxPropsSchema,
    ContainerProps,
    ContainerPropsSchema,
    ImageProps,
    ImagePropsSchema,
    InputProps,
    InputPropsSchema,
    RadioProps,
    RadioPropsSchema,
    SelectProps,
    SelectPropsSchema,
    SpacerProps,
    SpacerPropsSchema,
    TableProps,
    TablePropsSchema,
    TextProps,
    TextPropsSchema,
} from "./props";
import { LayoutConfig, LayoutConfigSchema, ResponsiveStyle, ResponsiveStyleSchema } from "./style";

export const nodeTypes = [
    "container",
    "accordion",
    "text",
    "button",
    "image",
    "input",
    "checkbox",
    "radio",
    "select",
    "spacer",
    "table",
] as const;

export const NodeTypeSchema = z.enum(nodeTypes);
export type NodeType = z.infer<typeof NodeTypeSchema>;

const baseNodeFields = {
    id: z.string().uuid(),
    style: ResponsiveStyleSchema,
};

export const TextNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("text"),
    props: TextPropsSchema,
});
export type TextNode = z.infer<typeof TextNodeSchema>;

export const ButtonNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("button"),
    props: ButtonPropsSchema,
});
export type ButtonNode = z.infer<typeof ButtonNodeSchema>;

export const ImageNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("image"),
    props: ImagePropsSchema,
});
export type ImageNode = z.infer<typeof ImageNodeSchema>;

export const InputNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("input"),
    props: InputPropsSchema,
});
export type InputNode = z.infer<typeof InputNodeSchema>;

export const CheckboxNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("checkbox"),
    props: CheckboxPropsSchema,
});
export type CheckboxNode = z.infer<typeof CheckboxNodeSchema>;

export const RadioNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("radio"),
    props: RadioPropsSchema,
});
export type RadioNode = z.infer<typeof RadioNodeSchema>;

export const SelectNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("select"),
    props: SelectPropsSchema,
});
export type SelectNode = z.infer<typeof SelectNodeSchema>;

export const SpacerNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("spacer"),
    props: SpacerPropsSchema,
});
export type SpacerNode = z.infer<typeof SpacerNodeSchema>;

export const TableNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("table"),
    props: TablePropsSchema,
});
export type TableNode = z.infer<typeof TableNodeSchema>;

export type LeafNode =
    | TextNode
    | ButtonNode
    | ImageNode
    | InputNode
    | CheckboxNode
    | RadioNode
    | SelectNode
    | SpacerNode
    | TableNode;

export type ContainerNode = {
    id: string;
    type: "container";
    props: ContainerProps;
    style: ResponsiveStyle;
    layout: LayoutConfig;
    children: BuilderNode[];
};

export type AccordionNode = {
    id: string;
    type: "accordion";
    props: AccordionProps;
    style: ResponsiveStyle;
    layout: LayoutConfig;
    children: BuilderNode[];
};

export type ChildrenNode = ContainerNode | AccordionNode;
export type BuilderNode = ChildrenNode | LeafNode;

export type NodeOf<T extends NodeType> = Extract<BuilderNode, { type: T }>;
export type NodePropsOf<T extends NodeType> = NodeOf<T>["props"];

export type NodePropsUpdate = {
    [K in NodeType]: {
        nodeType: K;
        props: NodePropsOf<K>;
    };
}[NodeType];

export const ContainerNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("container"),
    props: ContainerPropsSchema,
    layout: LayoutConfigSchema,
    get children(): z.ZodArray<z.ZodType<BuilderNode>> {
        return z.array(BuilderNodeSchema);
    },
});

export const AccordionNodeSchema = z.object({
    ...baseNodeFields,
    type: z.literal("accordion"),
    props: AccordionPropsSchema,
    layout: LayoutConfigSchema,
    get children(): z.ZodArray<z.ZodType<BuilderNode>> {
        return z.array(BuilderNodeSchema);
    },
});

export const BuilderNodeSchema: z.ZodType<BuilderNode> = z.discriminatedUnion("type", [
    ContainerNodeSchema,
    AccordionNodeSchema,
    TextNodeSchema,
    ButtonNodeSchema,
    ImageNodeSchema,
    InputNodeSchema,
    CheckboxNodeSchema,
    RadioNodeSchema,
    SelectNodeSchema,
    SpacerNodeSchema,
    TableNodeSchema,
]);

export const isContainerNode = (node: BuilderNode): node is ContainerNode => {
    return node.type === "container";
};

export const isChildrenNode = (node: BuilderNode): node is ChildrenNode => {
    return node.type === "container" || node.type === "accordion";
};

export const assertNever = (value: never): never => {
    throw new Error(`未対応のケースです: ${JSON.stringify(value)}`);
};

export type PropsByType = {
    container: ContainerProps;
    accordion: AccordionProps;
    text: TextProps;
    button: ButtonProps;
    image: ImageProps;
    input: InputProps;
    checkbox: CheckboxProps;
    radio: RadioProps;
    select: SelectProps;
    spacer: SpacerProps;
    table: TableProps;
};
