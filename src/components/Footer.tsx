import { config } from "../config";

export default function Footer() {
  return (
    <footer className="footer container">
      <span>Aviation EX{config.serviceArea ? ` · ${config.serviceArea}` : ""}</span>
      <span className="row">
        {config.email && <a href={`mailto:${config.email}`}>{config.email}</a>}
        {config.instagramUrl && (
          <a href={config.instagramUrl} target="_blank" rel="noreferrer">
            Instagram{config.instagramHandle ? ` ${config.instagramHandle}` : ""}
          </a>
        )}
        <a href="#privacy">Privacy</a>
      </span>
      <p id="privacy" className="small muted fullw">
        We use your name, email and photos only to assess, quote and carry out your job. We do not sell them.
        Ask us to delete your details at any time.
      </p>
    </footer>
  );
}
