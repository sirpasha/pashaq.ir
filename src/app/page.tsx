import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { StackMarquee } from "@/components/sections/stack-marquee";
import { Stats } from "@/components/sections/stats";
import { Projects } from "@/components/sections/projects";
import { Posts } from "@/components/sections/posts";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <StackMarquee />
        <Stats />
        <Projects />
        <Posts />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
