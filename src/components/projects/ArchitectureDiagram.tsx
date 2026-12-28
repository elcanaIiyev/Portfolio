import { Fragment } from "react";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { ProjectArchitecture } from "@/types/portfolio";

export interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
}

export function ArchitectureDiagram({
  architecture,
}: ArchitectureDiagramProps) {
  return (
    <div className="rounded-md border border-dashed border-border-strong bg-surface p-4 md:p-6">
      {architecture.containerLabel ? (
        <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-wider text-accent uppercase">
          <span
            className="inline-block size-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{architecture.containerLabel}</span>
        </div>
      ) : null}

      <ol
        aria-label="System architecture flow"
        className="flex flex-col items-stretch gap-2 md:flex-row md:flex-wrap md:items-center md:gap-3"
      >
        {architecture.nodes.map((node, index) => (
          <Fragment key={node.label}>
            <li className="flex min-w-36 flex-1 flex-col rounded-sm border border-border bg-elevated px-3.5 py-3 shadow-sm">
              <span className="font-mono text-xs text-muted">
                0{index + 1}
              </span>
              <span className="mt-1 text-sm font-semibold text-primary">
                {node.label}
              </span>
              <span className="mt-0.5 text-xs text-secondary">
                {node.detail}
              </span>
            </li>

            {index < architecture.nodes.length - 1 ? (
              <li
                aria-hidden="true"
                className="flex items-center justify-center text-accent"
              >
                <Icon
                  name="arrow-right"
                  className="size-4 rotate-90 md:rotate-0"
                />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>

      {architecture.footnote ? (
        <Text size="xs" tone="muted" className="mt-5 font-mono">
          {architecture.footnote}
        </Text>
      ) : null}
    </div>
  );
}
