import PageHero from "@/components/ui/PageHero";
import ProjectsBrowser from "@/components/projects/ProjectsBrowser";
import { IMG } from "@/lib/data";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio · Sample demonstration projects"
        title="Spaces We've"
        accent="Imagined."
        intro="Residences, apartments, villas and hospitality interiors. Browse by category, search by place or material, and open any project for the full story."
        image={IMG.livingDark}
        short
      />
      <section className="bg-ivory pb-32 pt-10">
        <div className="container-site">
          <ProjectsBrowser />
        </div>
      </section>
    </>
  );
}
