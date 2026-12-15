import { config } from "../config";

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <p className="eyebrow">Cars · Aircraft · Boats</p>
        <h1>Detailing for what you don't hand to just anyone.</h1>
        <p className="lead">
          Premium detailing, plus paintless dent removal for cars. We assess first, quote in writing, then book the work.
        </p>
        <div className="row">
          <a href="#book" className="btn btn-gold">Book an assessment</a>
          <a href="#services" className="btn btn-line">See what we do</a>
        </div>
        {config.serviceArea && <p className="small muted">Serving {config.serviceArea}</p>}
      </div>
      <img
        className="hero-img"
        src="/images/collage.jpeg"
        alt="Rear of a silver sports car in a dark garage"
        width={800}
        height={1200}
        fetchPriority="high"
      />
    </section>
  );
}
