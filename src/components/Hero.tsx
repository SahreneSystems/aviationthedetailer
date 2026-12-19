import { config } from "../config";

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <p className="eyebrow">Cars · Aircraft · Boats</p>
        <h1>Detailing for what you don't hand to just anyone.</h1>
        <p className="lead">
          Aviation EX wants every client to feel proud when they see their aircraft, boat or car again. Each one gets the same patience and attention to detail, and the finish should stand out from a distance. The black-and-gold brand is a "gold standard" with no shortcuts. It's a small team with personality that treats clients like connections rather than bookings, and it earns trust one flawless finish at a time.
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
