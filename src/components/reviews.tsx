"use client";
import { useActionState } from "react";
import type { Review } from "@/lib/data";
import { submitReviewAction, type ReviewActionState } from "@/lib/reviews/actions";

export function ReviewCard({ review }: { review: Review }) {
  const rating = Math.max(1, Math.min(5, review.rating || 5));
  return (
    <article className="card review-card">
      <p className="review-stars" aria-label={`${rating} out of 5 stars`}>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</p>
      <blockquote>“{review.quote}”</blockquote>
      <p className="review-author"><strong>{review.author}</strong>{review.role || review.company ? <><br /><span>{[review.role, review.company].filter(Boolean).join(", ")}</span></> : null}</p>
    </article>
  );
}

const initialState: ReviewActionState = {};

export function ReviewSubmitForm() {
  const [state, action, pending] = useActionState(submitReviewAction, initialState);
  if (state.success) {
    return <div className="form" role="status"><h2>REVIEW RECEIVED</h2><p>{state.success}</p></div>;
  }
  return (
    <form action={action} className="form" aria-describedby="review-status">
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label>Your name<input name="author_name" required autoComplete="name" placeholder="Your name" />
        {state.fieldErrors?.author_name ? <span className="form-error">{state.fieldErrors.author_name}</span> : null}</label>
      <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@yourbusiness.com" />
        <span className="micro">Used only to verify the review. It is not shown publicly.</span>
        {state.fieldErrors?.email ? <span className="form-error">{state.fieldErrors.email}</span> : null}</label>
      <label>Role or title<input name="author_title" autoComplete="organization-title" placeholder="Founder, manager, owner..." /></label>
      <label>Company or business<input name="company" autoComplete="organization" placeholder="Your business name" /></label>
      <fieldset className="rating-field">
        <legend>Rating</legend>
        <div className="rating-options">
          {[5, 4, 3, 2, 1].map((value) => (
            <label key={value}><input type="radio" name="rating" value={value} defaultChecked={value === 5} /> {value} ★</label>
          ))}
        </div>
      </fieldset>
      <label>Your review<textarea name="quote" required rows={6} minLength={20} maxLength={1000} placeholder="What was the project, and how did working together go?" />
        {state.fieldErrors?.quote ? <span className="form-error">{state.fieldErrors.quote}</span> : null}</label>
      <label>Photo or logo URL, optional<input name="image_url" type="url" placeholder="https://..." />
        {state.fieldErrors?.image_url ? <span className="form-error">{state.fieldErrors.image_url}</span> : null}</label>
      <button className="btn" type="submit" disabled={pending}>{pending ? "Submitting..." : "Submit review"}</button>
      <p className="micro" id="review-status" role="status" aria-live="polite">
        {state.error || "Reviews are checked before they appear publicly, so only real client reviews are shown."}
      </p>
    </form>
  );
}
