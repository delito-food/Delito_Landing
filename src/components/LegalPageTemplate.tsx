"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { AppLegalDocs, LegalDocument, LegalSection } from "@/lib/legalData";

interface LegalPageTemplateProps {
  appName: string;
  appIcon: string;
  appColor: string;
  docs: AppLegalDocs;
}

const anchor = (heading: string, i: number) =>
  `s${i + 1}-` + heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);

/* A list whose first line ends with ":" is a lead-in sentence followed by points. */
function Content({ content }: { content: string | string[] }) {
  if (typeof content === "string") return content ? <p>{content}</p> : null;
  if (content.length === 0) return null;
  const [first, ...rest] = content;
  const lead = first.trim().endsWith(":");
  return (
    <>
      {lead && <p>{first}</p>}
      <ul>
        {(lead ? rest : content).map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function Section({ section, id }: { section: LegalSection; id: string }) {
  return (
    <section id={id} className="doc-sec prose" style={{ marginBottom: "44px" }}>
      <h2 style={{ fontSize: "24px" }}>{section.heading}</h2>
      <Content content={section.content} />
      {section.subSections?.map((sub, si) => (
        <div key={si}>
          <h4>{sub.heading}</h4>
          <Content content={sub.content} />
        </div>
      ))}
    </section>
  );
}

function DocView({ doc }: { doc: LegalDocument }) {
  return (
    <div className="doc" style={{ marginTop: "40px" }}>
      <nav className="doc-nav" aria-label={`${doc.title} sections`}>
        <p className="group">On this page</p>
        {doc.sections.map((s, i) => (
          <a key={i} href={`#${anchor(s.heading, i)}`}>
            {s.heading}
          </a>
        ))}
      </nav>
      <div className="doc-body">
        <h2 className="doc-h2" style={{ fontSize: "34px" }}>
          {doc.title}
        </h2>
        <p className="page-meta" style={{ margin: "-8px 0 24px" }}>
          Effective {doc.effectiveDate}, version {doc.version}
        </p>
        <div className="panel" style={{ marginBottom: "44px" }}>
          <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.6, color: "#33463A" }}>{doc.intro}</p>
        </div>
        {doc.sections.map((section, i) => (
          <Section key={i} section={section} id={anchor(section.heading, i)} />
        ))}
        <p style={{ margin: "8px 0 0", paddingTop: "24px", borderTop: "1px solid #DCE9D5", fontSize: "15px", color: "#4E5F50" }}>
          For any questions about these policies, contact us at{" "}
          <a href="mailto:teams@delitofoods.com" style={{ color: "#187427", fontWeight: 600 }}>
            teams@delitofoods.com
          </a>{" "}
          or{" "}
          <a href="mailto:Delitosupportt@gmail.com" style={{ color: "#187427", fontWeight: 600 }}>
            Delitosupportt@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}

function LegalPageContent({ appName, appIcon, docs }: LegalPageTemplateProps) {
  const searchParams = useSearchParams();
  const activeTab: "privacy" | "terms" = searchParams.get("tab") === "terms" ? "terms" : "privacy";
  const doc = activeTab === "privacy" ? docs.privacyPolicy : docs.termsAndConditions;

  return (
    <div className="wrap" style={{ paddingBottom: "88px" }}>
      <div className="page-head" style={{ paddingBottom: 0 }}>
        <Link href="/legal" className="back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          All legal documents
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: "28px" }}>
          <div className="app-icon">
            <Image src={appIcon} alt="" width={64} height={64} />
          </div>
          <div>
            <h1 className="h1 legal-title">
              {appName}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E5F50", fontSize: "17px" }}>Privacy policy and terms</p>
          </div>
        </div>
        <div className="tabs" role="tablist" aria-label="Document">
          <Link
            href="?tab=privacy"
            replace
            scroll={false}
            className="tab"
            role="tab"
            aria-selected={activeTab === "privacy"}
          >
            Privacy policy
          </Link>
          <Link href="?tab=terms" replace scroll={false} className="tab" role="tab" aria-selected={activeTab === "terms"}>
            Terms and conditions
          </Link>
        </div>
      </div>
      <div role="tabpanel">
        <DocView doc={doc} />
      </div>
    </div>
  );
}

export default function LegalPageTemplate(props: LegalPageTemplateProps) {
  return (
    <Suspense fallback={<div className="wrap" style={{ minHeight: "60vh" }} />}>
      <LegalPageContent {...props} />
    </Suspense>
  );
}
