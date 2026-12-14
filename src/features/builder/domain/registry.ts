import {
    createDefaultLayout,
    createDefaultStyle,
    NodeOf,
    NodeType,
} from "./schema";

export type PaletteCategory = "basic" | "form" | "layout";

export type ComponentDefinition<T extends NodeType = NodeType> = {
    type: T;
    label: string;
    description?: string;
    category: PaletteCategory;
    canHaveChildren: T extends "container" | "accordion" ? true : false;
    createDefault: () => Omit<NodeOf<T>, "id">;
};

export type ComponentRegistry = {
    [K in NodeType]: ComponentDefinition<K>;
};

export const componentRegistry: ComponentRegistry = {
    container: {
        type: "container",
        label: "グループ",
        description: "要素をまとめるコンテナ",
        category: "layout",
        canHaveChildren: true,
        createDefault: () => ({
            type: "container",
            props: { fullWidth: false },
            style: createDefaultStyle(),
            layout: createDefaultLayout(),
            children: [],
        }),
    },
    accordion: {
        type: "accordion",
        label: "アコーディオン",
        description: "開閉できるコンテンツ領域",
        category: "basic",
        canHaveChildren: true,
        createDefault: () => ({
            type: "accordion",
            props: { title: "アコーディオン", defaultOpen: false, fullWidth: false },
            style: createDefaultStyle(),
            layout: createDefaultLayout(),
            children: [],
        }),
    },
    text: {
        type: "text",
        label: "テキスト",
        description: "見出しや本文",
        category: "basic",
        canHaveChildren: false,
        createDefault: () => ({
            type: "text",
            props: { content: "テキスト", tag: "p" },
            style: createDefaultStyle(),
        }),
    },
    button: {
        type: "button",
        label: "ボタン",
        category: "basic",
        canHaveChildren: false,
        createDefault: () => ({
            type: "button",
            props: { label: "ボタン", variant: "primary" },
            style: createDefaultStyle(),
        }),
    },
    image: {
        type: "image",
        label: "画像",
        category: "basic",
        canHaveChildren: false,
        createDefault: () => ({
            type: "image",
            props: { src: "", alt: "", objectFit: "cover" },
            style: createDefaultStyle(),
        }),
    },
    input: {
        type: "input",
        label: "入力欄",
        category: "form",
        canHaveChildren: false,
        createDefault: () => ({
            type: "input",
            props: { label: "", placeholder: "", inputType: "text" },
            style: createDefaultStyle(),
        }),
    },
    checkbox: {
        type: "checkbox",
        label: "チェックボックス",
        category: "form",
        canHaveChildren: false,
        createDefault: () => ({
            type: "checkbox",
            props: { label: "チェックボックス", checked: false, disabled: false },
            style: createDefaultStyle(),
        }),
    },
    radio: {
        type: "radio",
        label: "ラジオボタン",
        category: "form",
        canHaveChildren: false,
        createDefault: () => ({
            type: "radio",
            props: {
                label: "ラジオボタン",
                options: ["選択肢1", "選択肢2"],
                selected: "選択肢1",
                disabled: false,
            },
            style: createDefaultStyle(),
        }),
    },
    select: {
        type: "select",
        label: "セレクト",
        category: "form",
        canHaveChildren: false,
        createDefault: () => ({
            type: "select",
            props: {
                label: "選択してください",
                options: ["選択肢1", "選択肢2"],
                disabled: false,
            },
            style: createDefaultStyle(),
        }),
    },
    spacer: {
        type: "spacer",
        label: "スペース",
        description: "縦方向の余白",
        category: "layout",
        canHaveChildren: false,
        createDefault: () => ({
            type: "spacer",
            props: { size: 16 },
            style: createDefaultStyle(),
        }),
    },
    table: {
        type: "table",
        label: "テーブル",
        description: "行と列を持つ表",
        category: "basic",
        canHaveChildren: false,
        createDefault: () => ({
            type: "table",
            props: {
                caption: "",
                headers: ["項目 1", "項目 2", "項目 3"],
                rows: [
                    ["データ 1", "データ 2", "データ 3"],
                    ["データ 4", "データ 5", "データ 6"],
                ],
                showHeader: true,
                bordered: true,
                striped: true,
            },
            style: createDefaultStyle(),
        }),
    },
};

export const categoryOrder: readonly PaletteCategory[] = ["basic", "layout", "form"];

export type AnyComponentDefinition = ComponentRegistry[NodeType];

export const getPaletteItems = (): AnyComponentDefinition[] => {
    const definitions: AnyComponentDefinition[] = Object.values(componentRegistry);
    return categoryOrder.flatMap(
        (category) => definitions.filter((def) => def.category === category),
    );
};

export const getComponentDefinition = <T extends NodeType>(
    type: T,
): ComponentDefinition<T> => {
    const def = componentRegistry[type];

    if (!def) {
        throw new Error(`未登録のノード種別: ${type}`);
    }

    return def;
};

export const createNodeFromRegistry = <T extends NodeType>(
    type: T,
): NodeOf<T> => {
    const def = getComponentDefinition(type);

    return {
        id: crypto.randomUUID(),
        ...def.createDefault(),
    } as NodeOf<T>;
};

export const categoryLabelMap: Record<PaletteCategory, string> = {
    basic: "基本",
    layout: "レイアウト",
    form: "フォーム",
};
