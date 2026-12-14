import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { StackMarquee } from "@/components/sections/stack-marquee";
import { Stats } from "@/components/sections/stats";
import { Projects } from "@/components/sections/projects";
import { Posts } from "@/components/sections/posts";
import { Contact } from "@/components/sections/contact";
import { getSiteData } from "@/lib/queries";

export const revalidate = 60;

export default async function Home() {
  const data = await getSiteData();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero profile={data.profile} hero={data.hero} roles={data.roles} socials={data.socials} />
        <StackMarquee stack={data.stack} />
        <Stats stats={data.stats} />
        <Projects projects={data.projects} />
        <Posts posts={data.posts} />
        <Contact profile={data.profile} />
      </main>
      <SiteFooter socials={data.socials} />
    </>
  );
}
