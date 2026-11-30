"use client";

import { useEffect, useState } from "react";
import type { CertificateRecord } from "@/lib/certificates";

export default function CertificateResultCard({ certificate }: { certificate: CertificateRecord }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const isRevoked = certificate.status === "revoked";
  const isPdf = certificate.fileUrl?.toLowerCase().includes(".pdf");

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreviewOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewOpen]);

  return (
    <>
      <article style={{ marginTop: "36px", border: "1px solid #DCE9D5", borderRadius: "20px", overflow: "hidden", background: "#fff" }}>
        <div className={`status ${isRevoked ? "bad" : "ok"}`} style={{ borderRadius: 0 }}>
          {isRevoked ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6M12 16.5v.5" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12.5l2.7 2.7L16 9.8" />
            </svg>
          )}
          {isRevoked ? "This certificate has been revoked" : "Verified: this certificate was issued by Delito"}
        </div>

        <div style={{ padding: "28px 32px 32px" }}>
          <p style={{ margin: 0, fontSize: "14px", color: "#4E5F50" }}>{certificate.type}</p>
          <h2 style={{ margin: "6px 0 0", fontWeight: 800, fontStretch: "108%", fontSize: "32px", lineHeight: 1.15, letterSpacing: "-.01em" }}>
            {certificate.recipientName}
          </h2>
          {certificate.role && <p style={{ margin: "6px 0 0", color: "#187427", fontWeight: 600, fontSize: "17px" }}>{certificate.role}</p>}

          <dl className="facts">
            <div>
              <dt>Issued by</dt>
              <dd>{certificate.issuedBy}</dd>
            </div>
            <div>
              <dt>Issue date</dt>
              <dd>{certificate.issueDate}</dd>
            </div>
            {certificate.validUntil && (
              <div>
                <dt>Valid until</dt>
                <dd>{certificate.validUntil}</dd>
              </div>
            )}
            <div>
              <dt>Certificate ID</dt>
              <dd style={{ letterSpacing: ".02em" }}>{certificate.id}</dd>
            </div>
          </dl>

          {certificate.description && (
            <p style={{ margin: "24px 0 0", paddingTop: "20px", borderTop: "1px solid #DCE9D5", fontSize: "16px", lineHeight: 1.6, color: "#33463A" }}>
              {certificate.description}
            </p>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
            <button type="button" className="btn btn-g" onClick={() => setPreviewOpen(true)} disabled={!certificate.fileUrl}>
              Preview certificate
            </button>
            <a
              href={certificate.fileUrl || undefined}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!certificate.fileUrl}
              className="btn btn-line"
            >
              Download
            </a>
          </div>
        </div>
      </article>

      {previewOpen && certificate.fileUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${certificate.recipientName} certificate preview`}
          onClick={() => setPreviewOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(8,20,10,.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", width: "100%", maxWidth: "860px", height: "85vh", background: "#fff", borderRadius: "16px", overflow: "hidden" }}
          >
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close preview"
              className="arrow"
              style={{ position: "absolute", top: "12px", right: "12px", zIndex: 1, background: "#fff" }}
              autoFocus
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {isPdf ? (
              <iframe src={certificate.fileUrl} title="Certificate preview" style={{ width: "100%", height: "100%", border: 0 }} />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={certificate.fileUrl}
                alt={`${certificate.recipientName} certificate`}
                style={{ width: "100%", height: "100%", objectFit: "contain", background: "#F6F8F5" }}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function CertificateNotFound() {
  return (
    <div style={{ marginTop: "36px", padding: "28px 32px", borderRadius: "20px", background: "#FBEAE8", border: "1px solid #F2CFCB" }}>
      <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: "#A12A22" }}>No certificate found</h2>
      <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: 1.55, color: "#7A2A23" }}>
        No certificate matches that ID. Check the code printed on the certificate and try again.
      </p>
    </div>
  );
}
