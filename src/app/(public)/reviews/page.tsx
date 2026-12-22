import Link from "next/link";
import { getReviews } from "@/lib/data";
import { PageHero } from "@/components/ui";
import { ReviewCard } from "@/components/reviews";

export const metadata = { title: "Reviews", description: "Real client reviews for QuoreeStack, checked before publishing." };
export const revalidate = 300;

export default async function Page() {
  const reviews = await getReviews();
  return <>
    <PageHero eyebrow="Client reviews" title="REVIEWS" sub="Real reviews from clients, checked before they appear here." />
    <section className="section section-reviews">
      <div className="wrap">
        {reviews.length ? (
          <div className="grid">{reviews.map((review, i) => <ReviewCard review={review} key={`${review.author}-${i}`} />)}</div>
        ) : (
          <article className="card review-empty">
            <h2>BE THE FIRST</h2>
            <p>No approved client reviews are published yet. If we have worked together, your review can be the first one here.</p>
          </article>
        )}
        <div className="cta-row">
          <Link className="btn" href="/reviews/write">Write yours</Link>
          <Link className="btn secondary" href="/projects">See projects</Link>
        </div>
      </div>
    </section>
  </>;
}
