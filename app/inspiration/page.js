import PageHero from "@/components/ui/PageHero";
import InspirationLibrary from "@/components/inspiration/InspirationLibrary";
import { IMG } from "@/lib/data";

export const metadata = { title: "Inspiration Library" };

export default function InspirationPage() {
  return (
    <>
      <PageHero
        eyebrow="Inspiration Library"
        title="Collect the details"
        accent="you love."
        intro="Search by material or mood, filter by room and design style, view any image fullscreen and save favourites to your personal board."
        image={IMG.bathMarble}
        short
      />
      <section className="bg-ivory pb-32 pt-12">
        <div className="container-site">
          <InspirationLibrary syncUrl />
        </div>
      </section>
    </>
  );
}
