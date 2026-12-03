import {
    Breakpoint,
    BuilderNode,
    LayoutConfig,
    NodePropsUpdate,
    NodeType,
    PageDocument,
    PageLayout,
    PreviewMode,
    ResponsiveStyle,
} from "../domain/schema";

export type DocumentAction =
    | { type: "SELECT_NODE"; nodeId: string | null }
    | { type: "SET_HOVERED_NODE"; nodeId: string | null }
    | { type: "SET_PREVIEW_MODE"; mode: PreviewMode }
    | { type: "SET_PREVIEW_BREAKPOINT"; breakpoint: Breakpoint }
    | { type: "SET_DRAGGING"; isDragging: boolean }
    | { type: "ADD_NODE"; parentId: string; nodeType: NodeType; index?: number }
    | { type: "ADD_NODE_INSTANCE"; parentId: string; node: BuilderNode; index?: number }
    | { type: "REMOVE_NODE"; nodeId: string }
    | { type: "MOVE_NODE"; nodeId: string; toParentId: string; toIndex: number }
    | { type: "REPLACE_NODE_PROPS"; nodeId: string; update: NodePropsUpdate }
    | { type: "UPDATE_NODE_STYLE"; nodeId: string; style: ResponsiveStyle }
    | { type: "UPDATE_CONTAINER_LAYOUT"; nodeId: string; layout: Partial<LayoutConfig> }
    | { type: "UPDATE_PAGE_NAME"; name: string }
    | { type: "UPDATE_PAGE_LAYOUT"; pageLayout: Partial<PageLayout> }
    | { type: "LOAD_DOCUMENT"; document: PageDocument }
    | { type: "RESET_DOCUMENT"; name?: string }
    | { type: "UNDO" }
    | { type: "REDO" };
