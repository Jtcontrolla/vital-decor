import PageHero from "@/components/ui/PageHero";
import SavedBoard from "@/components/inspiration/SavedBoard";
import { IMG } from "@/lib/data";

export const metadata = { title: "Saved" };

export default function SavedPage() {
  return (
    <>
      <PageHero
        eyebrow="Your board"
        title="Saved"
        accent="inspiration."
        intro="Images you've saved are kept in this browser. Bring them into a project inquiry so our designers can see what you love."
        image={IMG.livingOak}
        short
      />
      <section className="bg-ivory pb-32 pt-12">
        <div className="container-site">
          <SavedBoard />
        </div>
      </section>
    </>
  );
}
