import { type FC } from "react";
import GuideTabs, { type GuideTabItem } from "../shared/components/GuideTabs";
import type { FlowInformationSection } from "./types";

interface DetailTabsHeaderProps {
    activeSection: FlowInformationSection;
    onChange: (section: FlowInformationSection) => void;
    hasExampleObject: boolean;
    hasStep: boolean;
    hasXValidations: boolean;
    hasXInputFormDoc?: boolean;
    /** Unused on this branch — the Sequence Diagram tab is intentionally disabled here
     * (see the commented-out tab entry below). Kept optional so callers that still pass
     * it (e.g. in step with `main-tech`) don't need a release-specific code path. */
    hasSequenceDiagram?: boolean;
    hasFormHtml?: boolean;
}

const DetailTabsHeader: FC<DetailTabsHeaderProps> = ({
    activeSection,
    onChange,
    hasExampleObject,
    hasStep,
    hasXValidations,
    hasXInputFormDoc = false,
    hasFormHtml = false,
}) => (
    <GuideTabs<FlowInformationSection>
        active={activeSection}
        onChange={onChange}
        tabs={
            [
                // {
                //     id: "sequence",
                //     label: "Sequence Diagram",
                //     visible: true,
                // },// commenting Sequence Diagram as there is not diagrams available
                {
                    id: "preview",
                    label: "Example Payload",
                    visible: hasExampleObject,
                },
                { id: "request", label: "Request Schema", visible: hasStep },
                {
                    id: "response",
                    label: "Response Schema",
                    visible: hasStep,
                },
                {
                    id: "html-form",
                    label: "Form Preview",
                    visible: hasFormHtml,
                },
                {
                    id: "x-validations",
                    label: "Validations",
                    visible: hasXValidations,
                },
                {
                    id: "xinput-form",
                    label: "XInput Form",
                    visible: hasXInputFormDoc,
                },
            ] satisfies GuideTabItem<FlowInformationSection>[]
        }
    />
);

export default DetailTabsHeader;
