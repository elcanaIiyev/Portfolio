import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  const {
    site,
    profile,
    skills,
    projects,
    experience,
    education,
    certifications,
  } = portfolio;

  return (
    <>
      <Hero profile={profile} resumeLabel={site.resumeLabel} />
      <Container>
        <Divider />
      </Container>
      <About profile={profile} />
      <Container>
        <Divider />
      </Container>
      <Skills skills={skills} />
      <Container>
        <Divider />
      </Container>
      <Projects projects={projects} />
      <Container>
        <Divider />
      </Container>
      <GitHubActivity socials={profile.socials} />
      {experience.length > 0 ? (
        <>
          <Container>
            <Divider />
          </Container>
          <Experience experience={experience} />
        </>
      ) : null}
      <Container>
        <Divider />
      </Container>
      <Education education={education} certifications={certifications} />
      <Container>
        <Divider />
      </Container>
      <Contact profile={profile} description={site.contactIntro} />
    </>
  );
}
