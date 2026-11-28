import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  careerRoles,
  formatCareerLocation,
  getCareerRole,
} from "@/lib/career-roles";

type CareerPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return careerRoles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CareerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerRole(slug);

  if (!role) {
    return { title: "Role not found | Diboruwa Careers" };
  }

  return {
    title: `${role.title} | Diboruwa Careers`,
    description: role.summary,
  };
}

export default async function CareerRolePage({ params }: CareerPageProps) {
  const { slug } = await params;
  const role = getCareerRole(slug);

  if (!role) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro-section">
          <div className="page-width career-role-intro">
            <a className="career-back-link" href="/careers">
              <span aria-hidden="true">←</span> All careers
            </a>
            <h1 className="page-title">{role.title}</h1>
            <p className="page-summary">{role.summary}</p>
            <div className="career-role-meta">
              <span>{role.category}</span>
              <span>{role.level}</span>
              <span>{formatCareerLocation(role)}</span>
              <span>Open opportunity</span>
            </div>
            <a
              className="button button-primary"
              href={`/careers/${role.slug}/apply`}
            >
              Apply for this role <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="page-width career-detail-layout">
          <div className="career-detail-content">
            <section className="career-detail-section">
              <h2>Why this role matters</h2>
              <p>{role.overview}</p>
              <p>{role.impact}</p>
            </section>
            <section className="career-detail-section">
              <h2>What you&apos;ll do</h2>
              <ul>
                {role.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </section>
            <section className="career-detail-section">
              <h2>What you&apos;ll bring</h2>
              <ul>
                {role.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </section>
            <section className="career-detail-section">
              <h2>What success looks like</h2>
              <ul>
                {role.success.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
            <section className="career-detail-section">
              <h2>Experience we value</h2>
              <ul>
                {role.preferred.map((qualification) => (
                  <li key={qualification}>{qualification}</li>
                ))}
              </ul>
            </section>
            <section className="career-detail-section">
              <h2>Building with purpose</h2>
              <p>
                Diboruwa is developing drone delivery systems with a focus on
                practical engineering, careful testing, and responsible
                operations. Our engineering and pilot teams learn together,
                using evidence from each stage of development to make better
                decisions about what comes next.
              </p>
            </section>
          </div>

          <aside className="career-apply-panel">
            <h2>Tell us about your experience.</h2>
            <p>
              The application asks about your relevant experience, previous
              work, interest in the role, and salary expectation.
            </p>
            <a
              className="button button-primary"
              href={`/careers/${role.slug}/apply`}
            >
              Start application <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
