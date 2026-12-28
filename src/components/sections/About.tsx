import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { Profile } from "@/types/portfolio";

export interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  const hasAvatar = Boolean(profile.avatar?.src);

  return (
    <Section id="about" eyebrow="About" title="Background">
      <div
        className={
          hasAvatar
            ? "grid items-start gap-8 md:grid-cols-[1fr_14rem] lg:gap-12"
            : "max-w-prose"
        }
      >
        <div className="space-y-4">
          {profile.summary.map((paragraph, index) => (
            <Text key={index} size="base" tone="secondary" className="max-w-prose">
              {paragraph}
            </Text>
          ))}
        </div>

        {profile.avatar?.src ? (
          <div className="max-w-56 overflow-hidden rounded-lg border border-border bg-surface">
            <Image
              src={profile.avatar.src}
              alt={profile.avatar.alt}
              width={profile.avatar.width}
              height={profile.avatar.height}
              sizes="224px"
              className="aspect-square w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
