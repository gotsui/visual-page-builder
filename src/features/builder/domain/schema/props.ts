import { z } from "zod";

export const textTags = ["p", "h1", "h2", "h3", "h4", "span"] as const;
export const TextTagSchema = z.enum(textTags);
export type TextTag = z.infer<typeof TextTagSchema>;

export const buttonVariants = ["primary", "secondary", "outline"] as const;
export const ButtonVariantSchema = z.enum(buttonVariants);
export type ButtonVariant = z.infer<typeof ButtonVariantSchema>;

export const objectFits = ["contain", "cover", "fill", "none", "scale-down"] as const;
export const ObjectFitSchema = z.enum(objectFits);
export type ObjectFit = z.infer<typeof ObjectFitSchema>;

export const inputTypes = ["text", "email", "password", "number", "tel", "url", "search"] as const;
export const InputTypeSchema = z.enum(inputTypes);
export type InputType = z.infer<typeof InputTypeSchema>;

export const ContainerPropsSchema = z.object({
    role: z.string().optional(),
    fullWidth: z.boolean().default(false),
});
export type ContainerProps = z.infer<typeof ContainerPropsSchema>;

export const AccordionPropsSchema = z.object({
    title: z.string().default("アコーディオン"),
    defaultOpen: z.boolean().default(false),
    fullWidth: z.boolean().default(false),
});
export type AccordionProps = z.infer<typeof AccordionPropsSchema>;

export const TextPropsSchema = z.object({
    content: z.string().default("テキスト"),
    tag: TextTagSchema.default("p"),
});
export type TextProps = z.infer<typeof TextPropsSchema>;

export const ButtonPropsSchema = z.object({
    label: z.string().default("ボタン"),
    variant: ButtonVariantSchema.default("primary"),
});
export type ButtonProps = z.infer<typeof ButtonPropsSchema>;

export const ImagePropsSchema = z.object({
    src: z.string().default(""),
    alt: z.string().default(""),
    objectFit: ObjectFitSchema.default("cover"),
});
export type ImageProps = z.infer<typeof ImagePropsSchema>;

export const InputPropsSchema = z.object({
    label: z.string().default(""),
    placeholder: z.string().default(""),
    inputType: InputTypeSchema.default("text"),
});
export type InputProps = z.infer<typeof InputPropsSchema>;

export const CheckboxPropsSchema = z.object({
    label: z.string().default("チェックボックス"),
    checked: z.boolean().default(false),
    disabled: z.boolean().default(false),
});
export type CheckboxProps = z.infer<typeof CheckboxPropsSchema>;

export const RadioPropsSchema = z.object({
    label: z.string().default("ラジオボタン"),
    options: z.array(z.string()).default(["選択肢1", "選択肢2"]),
    selected: z.string().default(""),
    disabled: z.boolean().default(false),
});
export type RadioProps = z.infer<typeof RadioPropsSchema>;

export const SelectPropsSchema = z.object({
    label: z.string().default("選択してください"),
    options: z.array(z.string()).default(["選択肢1", "選択肢2"]),
    disabled: z.boolean().default(false),
});
export type SelectProps = z.infer<typeof SelectPropsSchema>;

export const SpacerPropsSchema = z.object({
    size: z.number().min(0).default(16),
});
export type SpacerProps = z.infer<typeof SpacerPropsSchema>;

export const TablePropsSchema = z.object({
    caption: z.string().default(""),
    headers: z.array(z.string()).default(["項目 1", "項目 2", "項目 3"]),
    rows: z.array(z.array(z.string())).default([
        ["データ 1", "データ 2", "データ 3"],
        ["データ 4", "データ 5", "データ 6"],
    ]),
    showHeader: z.boolean().default(true),
    bordered: z.boolean().default(true),
    striped: z.boolean().default(true),
});
export type TableProps = z.infer<typeof TablePropsSchema>;
