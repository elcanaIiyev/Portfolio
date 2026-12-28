import { ContactForm } from "@/components/contact/ContactForm";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import type { Profile } from "@/types/portfolio";

export interface ContactProps {
  profile: Profile;
  description: string;
}

export function Contact({ profile, description }: ContactProps) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in Touch"
      description={description}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
        <div className="space-y-6">
          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Direct Email
            </p>
            <div className="mt-2">
              <TextLink href={`mailto:${profile.email}`}>
                <Icon name="mail" className="size-4" />
                {profile.email}
              </TextLink>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Location
            </p>
            <Text size="sm" tone="secondary" className="mt-2">
              {profile.location}
            </Text>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Socials
            </p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <TextLink
                    href={social.href}
                    external={social.href.startsWith("http")}
                    className="text-sm"
                  >
                    <Icon name={social.icon} className="size-4" />
                    {social.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Card>
          <ContactForm />
        </Card>
      </div>
    </Section>
  );
}
