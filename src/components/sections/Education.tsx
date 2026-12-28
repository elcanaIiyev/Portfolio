import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import { TimelineItem } from "@/components/ui/TimelineItem";
import type {
  Certification,
  Education as EducationEntry,
} from "@/types/portfolio";

export interface EducationProps {
  education: EducationEntry[];
  certifications: Certification[];
}

export function Education({ education, certifications }: EducationProps) {
  return (
    <Section
      id="education"
      eyebrow="Credentials"
      title={
        certifications.length > 0 ? "Education & Certifications" : "Education"
      }
    >
      <div className="space-y-12">
        <div className="space-y-8">
          {education.map((item) => (
            <TimelineItem
              key={`${item.institution}-${item.start}`}
              period={`${item.start} — ${item.end}`}
              title={
                item.field ? `${item.degree} — ${item.field}` : item.degree
              }
              org={item.institution}
            >
              {item.details && item.details.length > 0 ? (
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-secondary">
                  {item.details.map((detail) => (
                    <li key={detail} className="max-w-prose">
                      {detail}
                    </li>
                  ))}
                </ul>
              ) : null}
            </TimelineItem>
          ))}
        </div>

        {certifications.length > 0 ? (
          <div>
            <p className="mb-4 font-mono text-xs tracking-wider text-muted uppercase">
              Certifications
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {certifications.map((cert) => {
                const badgeText = [cert.category, cert.date]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <Card key={`${cert.name}-${cert.issuer}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Heading level={3} size="h3">
                          {cert.name}
                        </Heading>
                        <Text size="sm" tone="secondary" className="mt-1">
                          {cert.issuer}
                        </Text>
                      </div>
                      {badgeText ? (
                        <span className="shrink-0 font-mono text-xs text-accent">
                          {badgeText}
                        </span>
                      ) : null}
                    </div>
                    {cert.description ? (
                      <Text size="sm" tone="secondary" className="mt-3">
                        {cert.description}
                      </Text>
                    ) : null}
                    {cert.credentialId ? (
                      <Text size="xs" tone="muted" className="mt-3 font-mono">
                        ID: {cert.credentialId}
                      </Text>
                    ) : null}
                    {cert.credentialUrl ? (
                      <div className="mt-4">
                        <TextLink
                          href={cert.credentialUrl}
                          external
                          className="text-sm"
                        >
                          Verify credential
                          <Icon name="external-link" className="size-3.5" />
                        </TextLink>
                      </div>
                    ) : null}
                  </Card>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
