import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareerApplicationForm from "@/components/career-application-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  careerRoles,
  formatCareerLocation,
  getCareerRole,
} from "@/lib/career-roles";

type CareerApplicationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return careerRoles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CareerApplicationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerRole(slug);

  return {
    title: role
      ? `Apply: ${role.title} | Diboruwa Careers`
      : "Application not found | Diboruwa Careers",
  };
}

export default async function CareerApplicationPage({
  params,
}: CareerApplicationPageProps) {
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
          <div className="page-width career-application-intro">
            <a className="career-back-link" href={`/careers/${role.slug}`}>
              <span aria-hidden="true">←</span> Back to {role.title}
            </a>
            <h1 className="page-title">Apply for {role.title}.</h1>
            <p className="page-summary">
              Share your experience, interest in the role, and salary
              expectations, then provide a link to your resume. A LinkedIn
              profile is optional.
            </p>
          </div>
        </section>
        <section className="page-width career-application-layout">
          <aside className="career-application-aside">
            <h2>{role.title}</h2>
            <p className="career-application-location">
              {formatCareerLocation(role)}
            </p>
            <p>{role.summary}</p>
            <p>
              Questions about applying? Email{" "}
              <a href="mailto:info@diboruwa.com">info@diboruwa.com</a>.
            </p>
          </aside>
          <CareerApplicationForm
            roleSlug={role.slug}
            roleTitle={role.title}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
