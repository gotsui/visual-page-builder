"use client";

import {
    AnyComponentDefinition,
    categoryLabelMap,
    categoryOrder,
    getPaletteItems,
    PaletteCategory,
} from "../../domain/registry";
import { useDocumentStore } from "../../store/document-context";
import PaletteItem from "./PaletteItem";

const groupByCategory = (
    items: AnyComponentDefinition[],
): Record<PaletteCategory, AnyComponentDefinition[]> => {
    const initial: Record<PaletteCategory, AnyComponentDefinition[]> = {
        basic: [],
        layout: [],
        form: [],
    };

    return items.reduce((acc, item) => {
        acc[item.category].push(item);
        return acc;
    }, initial);
};

const Palette = () => {
    const { state, addNodeType } = useDocumentStore();
    const rootId = state.document.root.id;
    const grouped = groupByCategory(getPaletteItems());

    const categoryList = categoryOrder.filter((key) => grouped[key].length > 0);

    return (
        <aside className="flex h-full w-60 shrink-0 flex-col border-r border-slate-200 bg-slate-200">
            <div className="border-b border-slate-200 px-3 py-2">
                <h2 className="text-sm font-semibold text-slate-700">パレット</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                    クリックでキャンバスに追加
                </p>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
                {categoryList.map((category) => (
                    <section key={category} className="mb-4">
                        <h3 className="mb-1.5 px-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                            {categoryLabelMap[category]}
                        </h3>
                        <ul className="flex flex-col gap-1">
                            {grouped[category].map((item) => (
                                <PaletteItem
                                    key={item.type}
                                    item={item}
                                    rootId={rootId}
                                    onAdd={addNodeType}
                                />
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </aside>
    );
};

export default Palette;
