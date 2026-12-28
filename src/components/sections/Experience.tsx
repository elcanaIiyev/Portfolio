import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TimelineItem } from "@/components/ui/TimelineItem";
import type { Experience as ExperienceEntry } from "@/types/portfolio";

export interface ExperienceProps {
  experience: ExperienceEntry[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" eyebrow="Experience" title="Career Timeline">
      <div className="space-y-12">
        {experience.map((item) => (
          <TimelineItem
            key={`${item.company}-${item.start}`}
            period={`${item.start} — ${item.end}`}
            title={item.role}
            org={item.company}
            meta={item.location}
          >
            <Text size="base" tone="secondary" className="max-w-prose">
              {item.summary}
            </Text>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-secondary">
              {item.achievements.map((achievement) => (
                <li key={achievement} className="max-w-prose">
                  {achievement}
                </li>
              ))}
            </ul>
            {item.tech && item.tech.length > 0 ? (
              <ul className="flex flex-wrap gap-2 pt-1">
                {item.tech.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            ) : null}
          </TimelineItem>
        ))}
      </div>
    </Section>
  );
}
