import Link from "next/link";
import { PageHero } from "@/components/ui";
import { ReviewSubmitForm } from "@/components/reviews";

export const metadata = { title: "Write a review", description: "Share your experience working with QuoreeStack." };

export default function Page() {
  return <>
    <PageHero eyebrow="Client reviews" title="WRITE YOURS" sub="Tell future clients what the project was and how working together went. Reviews are checked before they appear publicly." />
    <section className="section section-reviews">
      <div className="wrap contact-grid">
        <div>
          <h2>BEFORE YOU WRITE</h2>
          <div className="contact-list">
            <p><strong>Keep it real</strong><br />Say what was built, what problem it solved, and how communication and delivery felt.</p>
            <p><strong>Your email stays private</strong><br />It is used only to verify the review and is never shown on the site.</p>
            <p><strong>Checked first</strong><br />Your review is saved as a draft and appears publicly only after approval.</p>
          </div>
          <div className="cta-row"><Link className="btn secondary" href="/reviews">See all reviews</Link></div>
        </div>
        <ReviewSubmitForm />
      </div>
    </section>
  </>;
}
