"use client";

import { useState } from "react";
import BuilderDndProvider from "../dnd/BuilderDndProvider";
import BuilderHeader from "./BuilderHeader";
import { Canvas } from "./canvas/Canvas";
import CodeExportPanel from "./code-export/CodeExportPanel";
import Inspector from "./inspector/Inspector";
import Palette from "./palette/Palette";

const BuilderShell = () => {
    const [codeOpen, setCodeOpen] = useState(false);

    return (
        <div className="flex h-screen flex-col bg-white text-slate-900">
            <BuilderHeader onOpenCode={() => setCodeOpen(true)} />
            <BuilderDndProvider>
                <div className="flex min-h-0 flex-1">
                    <Palette />
                    <Canvas />
                    <Inspector />
                </div>
            </BuilderDndProvider>
            <CodeExportPanel open={codeOpen} onClose={() => setCodeOpen(false)} />
        </div>
    );
};

export default BuilderShell;
