"use client";

import { useCallback, useState } from "react";

export const useLocalDraft = <T extends Record<string, unknown>>(
    initialValue: T,
    onCommit: (next: T) => void,
) => {
    const [draft, setDraft] = useState<T>(initialValue);

    const setField = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
        setDraft((prev) => ({ ...prev, [key]: value }));
    }, []);

    const commit = useCallback(() => {
        onCommit(draft);
    }, [draft, onCommit]);

    return { draft, setDraft, setField, commit };
};
