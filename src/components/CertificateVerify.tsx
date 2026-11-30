"use client";

import { useEffect, useState } from "react";
import { getCertificateById, type CertificateRecord } from "@/lib/certificates";
import CertificateResultCard, { CertificateNotFound } from "@/components/CertificateResultCard";

interface CertificateVerifyProps {
  /** Pre-fill and auto-search, used by the direct /certificate/[id] link. */
  initialId?: string;
}

export default function CertificateVerify({ initialId }: CertificateVerifyProps) {
  const [inputId, setInputId] = useState(initialId ?? "");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<CertificateRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runSearch(id: string) {
    if (!id.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const cert = await getCertificateById(id);
      setResult(cert);
      setSearched(true);
    } catch {
      setError("We couldn't check this certificate right now. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialId) {
      // Direct /certificate/[id] links verify straight away.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      runSearch(initialId);
    }
  }, [initialId]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runSearch(inputId);
  }

  return (
    <section className="wrap page-head" style={{ paddingBottom: "96px" }}>
      <div style={{ maxWidth: "780px" }}>
        <h1 className="h1">Verify a Delito certificate</h1>
        <p className="lead">Enter the certificate ID printed on the document to confirm that Delito issued it.</p>

        <form onSubmit={handleSubmit} className="form-row" style={{ marginTop: "36px" }}>
          <label htmlFor="certificate-id" className="sr-only">
            Certificate ID
          </label>
          <input
            id="certificate-id"
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="For example DELITO-INT-2026-001"
            autoComplete="off"
            spellCheck={false}
            className="field"
            style={{ letterSpacing: ".02em" }}
          />
          <button type="submit" className="btn btn-g" disabled={loading || !inputId.trim()} style={{ flex: "none", padding: "0 30px" }}>
            {loading ? "Checking…" : "Verify"}
          </button>
        </form>

        {error && (
          <p role="alert" style={{ margin: "16px 0 0", color: "#A12A22", fontSize: "15px" }}>
            {error}
          </p>
        )}

        <div aria-live="polite">
          {!loading && searched && (result ? <CertificateResultCard certificate={result} /> : <CertificateNotFound />)}
        </div>
      </div>
    </section>
  );
}
