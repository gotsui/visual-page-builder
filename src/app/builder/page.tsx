import BuilderShell from "@/features/builder/components/BuilderShell";
import { createEmptyPageDocument } from "@/features/builder/domain/factory";
import { DocumentProvider } from "@/features/builder/store/document-context";

export const dynamic = "force-dynamic";

const BuilderPage = () => {
    const initialDocument = createEmptyPageDocument();

    return (
        <DocumentProvider initialDocument={initialDocument}>
            <BuilderShell />
        </DocumentProvider>
    );
};

export default BuilderPage;
