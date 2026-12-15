import { useEffect, useState } from "react";
import { config, services } from "../config";
import type { Asset } from "../config";

const assets: Asset[] = ["Car", "Aircraft", "Boat"];

export default function BookingFlow({ preselect }: { preselect: Asset | null }) {
  const [asset, setAsset] = useState<Asset | null>(null);
  const [service, setService] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Remember the last choice so returning clients skip step 1.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("aex-asset") as Asset | null;
      if (saved && assets.includes(saved)) setAsset(saved);
    } catch { /* storage unavailable */ }
  }, []);

  useEffect(() => {
    if (preselect) {
      setAsset(preselect);
      setService(null);
    }
  }, [preselect]);

  const pickAsset = (a: Asset) => {
    setAsset(a);
    setService(null);
    try { localStorage.setItem("aex-asset", a); } catch { /* ignore */ }
  };

  const summary = asset && service ? `${asset} · ${service}` : "";
  const step = !asset ? 1 : !service ? 2 : 3;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch { setCopied(false); }
  };

  const mailto = config.email
    ? `mailto:${config.email}?subject=${encodeURIComponent("Assessment request: " + summary)}`
    : "";

  return (
    <section id="book" className="section container book">
      <div className="book-intro">
        <h2>Book an assessment</h2>
        <p className="lead">Three taps to request a date. You approve a written quote before we start.</p>
        {config.email && <p className="muted">Rather write to us? <a href={`mailto:${config.email}`}>{config.email}</a></p>}
      </div>

      <div className="panel" aria-live="polite">
        <div className="row between small">
          <span className="gold bold">Step {step} of 3</span>
          <span className="muted">No payment to request a date</span>
        </div>

        {step === 1 && (
          <div className="stack">
            <h3>What are we looking after?</h3>
            {assets.map((a) => (
              <button key={a} type="button" className="choice" onClick={() => pickAsset(a)}>{a}</button>
            ))}
          </div>
        )}

        {step === 2 && asset && (
          <div className="stack">
            <h3>What does your {asset.toLowerCase()} need?</h3>
            {services[asset].map((s) => (
              <button key={s} type="button" className="choice" onClick={() => setService(s)}>{s}</button>
            ))}
            <button type="button" className="link-btn" onClick={() => setAsset(null)}>Back</button>
          </div>
        )}

        {step === 3 && (
          <div className="stack">
            <h3>Pick an assessment date</h3>
            <p className="muted">
              You chose: <strong className="white">{summary}</strong>. Add it to the booking notes so we arrive prepared.
            </p>
            <div className="row">
              <button type="button" className="btn btn-line btn-sm" onClick={copy}>
                {copied ? "Copied" : "Copy details"}
              </button>
              {config.photoFormUrl && (
                <a className="btn btn-line btn-sm" href={config.photoFormUrl} target="_blank" rel="noreferrer">
                  Send photos
                </a>
              )}
            </div>
            {config.gcalEmbedUrl ? (
              <iframe
                className="gcal"
                src={config.gcalEmbedUrl}
                title="Book an assessment"
                loading="lazy"
              />
            ) : (
              <div className="notice">
                The booking calendar is not connected yet. Add your Google Calendar embed link to the
                environment settings (see README).
              </div>
            )}
            {config.gcalBookingUrl && (
              <a href={config.gcalBookingUrl} target="_blank" rel="noreferrer" className="small">
                Calendar not loading? Open it in a new tab
              </a>
            )}
            {mailto && <a href={mailto} className="small">Or email us this request</a>}
            <button type="button" className="link-btn" onClick={() => setService(null)}>Back</button>
          </div>
        )}
      </div>
    </section>
  );
}
