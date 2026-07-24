import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import GithubProjectsSection from "@/components/sections/GithubProjectsSection";
import MediumArticlesSection from "@/components/sections/MediumArticlesSection";
import StoryFinaleSection from "@/components/sections/StoryFinaleSection";
import StoryProgress from "@/components/story/StoryProgress";
import { getLatestGithubProjects } from "@/lib/github-projects";
import { getMediumArticles } from "@/lib/medium";

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, articles] = await Promise.all([
    getLatestGithubProjects(),
    getMediumArticles(),
  ]);

  return (
    <>
      <StoryProgress />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ExpertiseSection />
      <GithubProjectsSection projects={projects} />
      <MediumArticlesSection articles={articles} />
      <StoryFinaleSection />
    </>
  );
}
