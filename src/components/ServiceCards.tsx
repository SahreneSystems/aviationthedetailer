import type { Asset } from "../config";

const cards: { asset: Asset; img: string; alt: string; text: string }[] = [
  {
    asset: "Car",
    img: "/images/car.jpg",
    alt: "Detailed silver sports car",
    text: "Interior and exterior detailing, and paintless dent removal where the paint and panel allow it.",
  },
  {
    asset: "Aircraft",
    img: "/images/plane.jpg",
    alt: "Aircraft on the apron at night",
    text: "Exterior and cabin detailing, scheduled around your hangar access and flying.",
  },
  {
    asset: "Boat",
    img: "/images/boat.jpg",
    alt: "Varnished wooden boat cockpit",
    text: "Hull, deck and interior detailing at your mooring or storage.",
  },
];

export default function ServiceCards({ onChoose }: { onChoose: (a: Asset) => void }) {
  return (
    <section id="services" className="section container">
      <h2>Choose what you own</h2>
      <div className="cards">
        {cards.map((c) => (
          <article key={c.asset} className="card">
            <img src={c.img} alt={c.alt} loading="lazy" />
            <h3>{c.asset === "Car" ? "Cars" : c.asset === "Boat" ? "Boats" : "Aircraft"}</h3>
            <p className="muted">{c.text}</p>
            <button type="button" className="link-btn" onClick={() => onChoose(c.asset)}>
              Book a {c.asset.toLowerCase()} assessment
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
