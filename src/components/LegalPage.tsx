import type { ReactNode } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHeader } from "@/components/PageHeader";
import { LEGAL } from "@/lib/legal-config";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Legal" title={title} description={`EventOrbit Nova · ${LEGAL.website}`} />
      <section className="mx-auto max-w-3xl px-5 md:px-8 py-16 legal-content">
        <p>
          <strong>Effective date:</strong> {LEGAL.effectiveDate}
        </p>
        {children}
        <style>{`
          .legal-content h2 { font-family: var(--font-display, inherit); font-size: 1.25rem; font-weight: 600; margin-top: 2rem; margin-bottom: 0.75rem; }
          .legal-content h3 { font-size: 1.05rem; font-weight: 600; margin-top: 1.5rem; margin-bottom: 0.5rem; }
          .legal-content p { margin-bottom: 1rem; line-height: 1.7; color: var(--foreground); }
          .legal-content ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
          .legal-content li { margin-bottom: 0.5rem; line-height: 1.7; }
          .legal-content a { color: var(--brand-violet); text-decoration: underline; }
        `}</style>
      </section>
    </SiteLayout>
  );
}
