/**
 * Match a testimonial/review to the project it belongs to, so review
 * cards can show that project's image. Matching is by the testimonial's
 * company against project titles (the same approach the project detail
 * page already used), normalised for case and punctuation. No match
 * returns null — callers show no project image rather than a wrong one.
 */

export type TestimonialProjectRef = {
  title: string;
  slug: string;
  thumbnail_url: string | null;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function matchTestimonialProject<T extends TestimonialProjectRef>(
  testimonial: { company?: string | null },
  projects: T[],
): T | null {
  if (!testimonial.company) return null;
  const company = normalize(testimonial.company);
  if (!company) return null;

  // Exact / contained title match first.
  const contained = projects.find((project) => {
    const title = normalize(project.title);
    return title.includes(company) || company.includes(title);
  });
  if (contained) return contained;

  // Then a shared distinctive first word (e.g. company "Starlights"
  // for project "Starlights Visuals").
  const companyFirst = company.split(" ")[0];
  if (companyFirst && companyFirst.length >= 4) {
    return (
      projects.find(
        (project) => normalize(project.title).split(" ")[0] === companyFirst,
      ) ?? null
    );
  }
  return null;
}

/** Project image for a review: matched project thumbnail, else the
 *  review's own uploaded image, else null. */
export function reviewImageUrl(
  testimonial: { company?: string | null; image_url?: string | null },
  projects: TestimonialProjectRef[],
): { url: string; project: TestimonialProjectRef | null } | null {
  const project = matchTestimonialProject(testimonial, projects);
  if (project?.thumbnail_url) return { url: project.thumbnail_url, project };
  if (testimonial.image_url) return { url: testimonial.image_url, project };
  return null;
}
