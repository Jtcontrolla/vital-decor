import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-espresso text-ivory">
      <div className="container-site pt-24">
        <p className="label text-ivory/60">404</p>
        <h1 className="h-display mt-6 text-[clamp(44px,7vw,110px)]">
          This room <em className="italic text-champagne">doesn't exist.</em>
        </h1>
        <Link href="/" className="btn btn-light mt-10">
          Back home
        </Link>
      </div>
    </section>
  );
}
