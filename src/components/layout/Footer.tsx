import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { portfolio } from "@/data/portfolio";
import { getCurrentYear } from "@/lib/date";

export async function Footer() {
  const { profile, site } = portfolio;
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-center text-sm text-muted sm:text-left">
          © {year} {profile.name}. {site.footerNote}
        </p>

        <ul className="flex items-center gap-1" aria-label="Social links">
          {profile.socials.map((social) => {
            const isExternal = social.href.startsWith("http");
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="inline-flex size-11 items-center justify-center rounded-md text-secondary transition-colors duration-150 hover:bg-elevated hover:text-primary"
                >
                  <Icon name={social.icon} />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
